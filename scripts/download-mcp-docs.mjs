import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { enrichOpenApi, renderParameterEnrichmentMarkdown } from './openapi-enrichment.mjs';

const apiKey = process.env.TRUSTPILOT_API_KEY || process.env.TRUSTPILOT_RAPIDAPI_KEY || process.env.RAPIDAPI_KEY;

if (!apiKey) {
  throw new Error('Set TRUSTPILOT_API_KEY or RAPIDAPI_KEY before downloading MCP docs.');
}

const apiHost = process.env.TRUSTPILOT_RAPIDAPI_HOST || 'trustpilot4.p.rapidapi.com';
const mcpUrl = process.env.RAPIDAPI_MCP_URL || 'https://mcp.rapidapi.com';
const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageMetadata = JSON.parse(await readFile(resolve(packageDir, 'package.json'), 'utf8'));

const headers = {
  'content-type': 'application/json',
  accept: 'application/json, text/event-stream',
  'x-api-host': apiHost,
  'x-api-key': apiKey,
};

async function rpc(message) {
  const response = await fetch(mcpUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify(message),
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`RapidAPI MCP returned HTTP ${response.status}: ${text.slice(0, 300)}`);
  }
  if (!text) return undefined;
  const payload = JSON.parse(text);
  if (payload.error) {
    throw new Error(`RapidAPI MCP error ${payload.error.code}: ${payload.error.message}`);
  }
  return payload.result;
}

await rpc({
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: '@checkleaked/trustpilot-api-docs', version: '1.0.0' },
  },
});

// RapidAPI's stateless MCP endpoint accepts `initialize` and `tools/list` but
// currently answers `notifications/initialized` with JSON-RPC -32601. No
// session id is issued, so there is no notification step to complete.
const result = await rpc({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} });
const tools = result?.tools;
if (!Array.isArray(tools) || tools.length === 0) {
  throw new Error('RapidAPI MCP returned no tools.');
}

const snapshot = {
  source: mcpUrl,
  apiHost,
  protocolVersion: '2024-11-05',
  downloadedAt: new Date().toISOString(),
  toolCount: tools.length,
  tools,
};

const openapi = enrichOpenApi({
  openapi: '3.1.0',
  info: {
    title: 'CheckLeaked Trustpilot API',
    version: packageMetadata.version,
    description:
      'Request contract generated from the RapidAPI MCP tool catalogue. The MCP currently publishes input schemas but no response schemas; SDK response types are curated from live responses and repository contracts.',
  },
  servers: [{ url: `https://${apiHost}` }],
  security: [{ RapidApiKey: [] }],
  paths: buildPaths(tools),
  components: {
    securitySchemes: {
      RapidApiKey: {
        type: 'apiKey',
        in: 'header',
        name: 'x-rapidapi-key',
      },
    },
  },
});

await Promise.all([
  writeJson(resolve(packageDir, 'mcp-tools.json'), snapshot),
  writeJson(resolve(packageDir, 'openapi.json'), openapi),
  writeFile(
    resolve(packageDir, 'RAPIDAPI_PARAMETER_ENRICHMENT.md'),
    `${renderParameterEnrichmentMarkdown(openapi, snapshot).trim()}\n`,
    'utf8',
  ),
]);

console.log(`Downloaded ${tools.length} RapidAPI MCP operations.`);
console.log(`Wrote ${resolve(packageDir, 'mcp-tools.json')}`);
console.log(`Wrote ${resolve(packageDir, 'openapi.json')}`);
console.log(`Wrote ${resolve(packageDir, 'RAPIDAPI_PARAMETER_ENRICHMENT.md')}`);

function buildPaths(toolList) {
  const paths = {};
  for (const tool of toolList) {
    const properties = tool.inputSchema?.properties || {};
    const path = properties._endpoint?.default;
    const method = String(properties._method?.default || 'GET').toLowerCase();
    if (typeof path !== 'string') continue;

    const required = new Set(tool.inputSchema?.required || []);
    const parameters = Object.entries(properties)
      .filter(([name]) => !name.startsWith('_'))
      .map(([name, source]) => ({
        name,
        in: source.in || 'query',
        required: source.in === 'path' || required.has(name),
        description: source.description || undefined,
        schema: cleanSchema(source),
      }));
    parameters.unshift({
      name: 'x-rapidapi-host',
      in: 'header',
      required: true,
      description: 'RapidAPI product host.',
      schema: { type: 'string', default: apiHost },
    });

    paths[path] ||= {};
    paths[path][method] = {
      operationId: operationId(tool.name),
      summary: String(tool.name).replaceAll('_', ' '),
      description: tool.description || undefined,
      parameters,
      responses: {
        200: {
          description: 'Successful response. See the SDK TypeScript return type for the curated response contract.',
          content: {
            'application/json': {
              schema: {},
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                additionalProperties: true,
              },
            },
          },
        },
      },
    };
  }
  return paths;
}

function cleanSchema(source) {
  const schema = {};
  for (const key of ['type', 'format', 'enum', 'minimum', 'maximum', 'minLength', 'maxLength']) {
    if (source[key] !== undefined) schema[key] = source[key];
  }
  if (!schema.type) schema.type = 'string';
  if (source.default !== undefined) {
    schema.default =
      schema.type === 'number' || schema.type === 'integer'
        ? Number(source.default)
        : schema.type === 'boolean'
          ? source.default === true || source.default === 'true'
          : source.default;
  }
  return schema;
}

function operationId(name) {
  return String(name)
    .replace(/[^A-Za-z0-9]+(.)/g, (_match, next) => String(next).toUpperCase())
    .replace(/^[^A-Za-z_]+/, '')
    .replace(/^./, (char) => char.toLowerCase());
}

async function writeJson(path, value) {
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}
