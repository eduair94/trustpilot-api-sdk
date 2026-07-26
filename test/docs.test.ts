import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('downloaded RapidAPI MCP docs', () => {
  it('contains the complete 24-operation tool catalogue', () => {
    const snapshot = JSON.parse(readFileSync(resolve('mcp-tools.json'), 'utf8')) as {
      toolCount: number;
      tools: Array<{ name: string }>;
    };
    expect(snapshot.toolCount).toBe(24);
    expect(snapshot.tools).toHaveLength(24);
    expect(snapshot.tools.some((tool) => tool.name === 'Company_Search')).toBe(true);
  });

  it('generates a valid OpenAPI path entry for every MCP tool', () => {
    const spec = JSON.parse(readFileSync(resolve('openapi.json'), 'utf8')) as {
      openapi: string;
      paths: Record<string, Record<string, unknown>>;
    };
    const operationCount = Object.values(spec.paths).reduce(
      (total, pathItem) => total + Object.keys(pathItem).length,
      0,
    );
    expect(spec.openapi).toBe('3.1.0');
    expect(operationCount).toBe(24);
    expect(spec.paths['/trustpilot/businessunits/search']?.get).toBeDefined();
  });
});
