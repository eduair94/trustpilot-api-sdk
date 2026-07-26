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

  it('enriches every documented parameter with a description', () => {
    const spec = readSpec();
    const parameters = Object.values(spec.paths).flatMap((pathItem) =>
      Object.values(pathItem).flatMap((operation) => operation.parameters ?? []),
    );

    expect(parameters.length).toBeGreaterThan(100);
    expect(parameters.filter((parameter) => !parameter.description?.trim())).toEqual([]);
  });

  it('repairs the recent-company limit typo and adds dataset controls', () => {
    const spec = readSpec();
    const recent = queryParameters(spec, '/trustpilot/insights/companies/recent');
    const top = queryParameters(spec, '/trustpilot/insights/companies/top');

    expect(recent.has('limit')).toBe(true);
    expect(recent.has('limi')).toBe(false);
    expect(top).toEqual(new Set(['categoryId', 'countryCode', 'minReviews', 'limit', 'refresh']));
    expect(queryParameters(spec, '/trustpilot/insights/stats')).toEqual(new Set(['refresh']));
  });

  it('documents category shortcut and catalogue query parameters', () => {
    const spec = readSpec();
    const expectedCategoryFilters = new Set([
      'page',
      'country',
      'claimed',
      'sort',
      'trustScore',
      'subcategories',
      'location',
      'variant',
    ]);

    expect(queryParameters(spec, '/trustpilot/category/{categoryId}/recent')).toEqual(expectedCategoryFilters);
    expect(queryParameters(spec, '/trustpilot/category/{categoryId}/newest')).toEqual(expectedCategoryFilters);
    expect(queryParameters(spec, '/trustpilot/categories/all')).toEqual(new Set(['forceRefresh', 'raw']));
  });

  it('documents the full shared lead filter grammar', () => {
    const spec = readSpec();
    for (const path of [
      '/trustpilot/data/leads',
      '/trustpilot/data/leads/unclaimed',
      '/trustpilot/data/leads/weak-reply',
    ]) {
      const parameters = queryParameters(spec, path);
      for (const requiredName of [
        'categoryIn',
        'excludeCategory',
        'countryIn',
        'validEmailOnly',
        'validPhoneOnly',
        'minReplyPercentage',
        'notSeenSince',
        'minLat',
        'maxLat',
        'minLng',
        'maxLng',
        'page',
        'limit',
        'sortBy',
        'order',
      ]) {
        expect(parameters.has(requiredName), `${path}: ${requiredName}`).toBe(true);
      }
    }
  });

  it('uses repeatable OpenAPI arrays for multi-value query parameters', () => {
    const spec = readSpec();
    const operation = spec.paths['/trustpilot/category/{categoryId}/companies'].get;
    const subcategories = operation.parameters.find((parameter) => parameter.name === 'subcategories');

    expect(subcategories?.schema.type).toBe('array');
    expect(subcategories?.style).toBe('form');
    expect(subcategories?.explode).toBe(true);
  });
});

interface OpenApiParameter {
  name: string;
  in: string;
  description?: string;
  schema: { type?: string };
  style?: string;
  explode?: boolean;
}

interface OpenApiOperation {
  parameters?: OpenApiParameter[];
}

interface OpenApiSpec {
  paths: Record<string, Record<string, OpenApiOperation>>;
}

function readSpec(): OpenApiSpec {
  return JSON.parse(readFileSync(resolve('openapi.json'), 'utf8')) as OpenApiSpec;
}

function queryParameters(spec: OpenApiSpec, path: string): Set<string> {
  return new Set(
    (spec.paths[path]?.get?.parameters ?? [])
      .filter((parameter) => parameter.in === 'query')
      .map((parameter) => parameter.name),
  );
}
