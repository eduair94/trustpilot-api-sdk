import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { enrichOpenApi, renderParameterEnrichmentMarkdown } from './openapi-enrichment.mjs';

const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const openApiPath = resolve(packageDir, 'openapi.json');
const mcpToolsPath = resolve(packageDir, 'mcp-tools.json');
const enrichmentPath = resolve(packageDir, 'RAPIDAPI_PARAMETER_ENRICHMENT.md');

const [spec, snapshot, packageMetadata] = await Promise.all([
  readJson(openApiPath),
  readJson(mcpToolsPath),
  readJson(resolve(packageDir, 'package.json')),
]);

spec.info.version = packageMetadata.version;
enrichOpenApi(spec);

await Promise.all([
  writeJson(openApiPath, spec),
  writeFile(enrichmentPath, `${renderParameterEnrichmentMarkdown(spec, snapshot).trim()}\n`, 'utf8'),
]);

console.log(`Enriched ${openApiPath}`);
console.log(`Wrote ${enrichmentPath}`);

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

async function writeJson(path, value) {
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}
