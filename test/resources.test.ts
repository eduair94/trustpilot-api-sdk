import { describe, expect, it } from 'vitest';
import { createClient, TrustpilotApiClient } from '../src';
import type { FetchLike } from '../src/types/common';

function capturingClient() {
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const fetch: FetchLike = async (url, init) => {
    calls.push({ url, init });
    return new Response(JSON.stringify({ data: {}, statusCode: 200 }), {
      headers: { 'content-type': 'application/json' },
    });
  };
  return { api: createClient({ apiKey: 'test', fetch, retries: 0 }), calls };
}

describe('resource namespaces', () => {
  it('exposes all public namespaces', () => {
    const { api } = capturingClient();
    expect(api).toBeInstanceOf(TrustpilotApiClient);
    for (const name of ['categories', 'companies', 'consumers', 'google', 'health', 'insights', 'leads', 'reviews']) {
      expect(api[name as keyof TrustpilotApiClient]).toBeDefined();
    }
  });

  it('maps the user-provided company search example', async () => {
    const { api, calls } = capturingClient();
    await api.companies.search({
      query: 'google',
      page: 1,
      perPage: 10,
      sortBy: 'trustscore desc',
      country: 'US',
    });
    expect(calls[0].url).toBe(
      'https://trustpilot4.p.rapidapi.com/trustpilot/businessunits/search?query=google&page=1&perPage=10&sortBy=trustscore+desc&country=US',
    );
  });

  it('encodes path parameters and keeps them out of the query', async () => {
    const { api, calls } = capturingClient();
    await api.categories.companies({ categoryId: 'a/b c', page: 2 });
    expect(calls[0].url).toBe('https://trustpilot4.p.rapidapi.com/trustpilot/category/a%2Fb%20c/companies?page=2');
  });

  it('uses the real `limit` parameter despite the MCP catalogue typo', async () => {
    const { api, calls } = capturingClient();
    await api.insights.recentlyUpdated({ limit: 12, sinceMs: 3_600_000 });
    expect(calls[0].url).toContain('limit=12');
    expect(calls[0].url).not.toContain('limi=');
  });

  it('sends the enriched analytics refresh parameter without breaking request options', async () => {
    const { api, calls } = capturingClient();
    await api.insights.stats({ refresh: true }, { timeoutMs: 5_000 });
    await api.insights.stats({ timeoutMs: 5_000 });

    expect(calls[0].url).toBe('https://trustpilot4.p.rapidapi.com/trustpilot/insights/stats?refresh=true');
    expect(calls[1].url).toBe('https://trustpilot4.p.rapidapi.com/trustpilot/insights/stats');
  });

  it('serializes the extended lead-enrichment filters', async () => {
    const { api, calls } = capturingClient();
    await api.leads.list({
      validEmailOnly: true,
      categoryIn: ['software-company', 'web-designer'],
      minLat: 40.4,
      maxLat: 41,
      minLng: -74.3,
      maxLng: -73.6,
    });

    const url = new URL(calls[0].url);
    expect(url.searchParams.get('validEmailOnly')).toBe('true');
    expect(url.searchParams.getAll('categoryIn')).toEqual(['software-company', 'web-designer']);
    expect(url.searchParams.get('minLat')).toBe('40.4');
    expect(url.searchParams.get('maxLng')).toBe('-73.6');
  });

  it('maps all 24 MCP operations to SDK methods', () => {
    const { api } = capturingClient();
    const methods = [
      api.reviews.list,
      api.reviews.filtered,
      api.reviews.count,
      api.companies.search,
      api.companies.profile,
      api.companies.suggestions,
      api.companies.semanticSuggestions,
      api.categories.search,
      api.categories.get,
      api.categories.companies,
      api.categories.recent,
      api.categories.newest,
      api.categories.all,
      api.consumers.reviews,
      api.insights.companies,
      api.insights.facets,
      api.insights.stats,
      api.insights.topCompanies,
      api.insights.recentlyUpdated,
      api.leads.list,
      api.leads.unclaimed,
      api.leads.weakReply,
      api.google.businessReviews,
      api.health.check,
    ];
    expect(methods).toHaveLength(24);
    expect(methods.every((method) => typeof method === 'function')).toBe(true);
  });
});
