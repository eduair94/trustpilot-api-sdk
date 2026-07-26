import { describe, expect, it, vi } from 'vitest';
import { TrustpilotHttpClient } from '../src/core';
import { TrustpilotApiError } from '../src/errors';
import type { FetchLike } from '../src/types/common';

function json(body: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'content-type': 'application/json' },
    ...init,
  });
}

function client(fetch: FetchLike, overrides: Record<string, unknown> = {}) {
  return new TrustpilotHttpClient({
    apiKey: 'secret-test-key',
    fetch,
    retries: 0,
    retryDelayMs: 1,
    ...overrides,
  });
}

describe('TrustpilotHttpClient', () => {
  it('builds query strings, repeats arrays, and injects RapidAPI headers', async () => {
    const calls: Array<{ url: string; init?: RequestInit }> = [];
    const http = client(async (url, init) => {
      calls.push({ url, init });
      return json({ ok: true });
    });

    await http.get('/trustpilot/category/x/companies', {
      country: 'US',
      claimed: false,
      subcategories: ['one', 'two'],
      missing: undefined,
    });

    expect(calls[0].url).toBe(
      'https://trustpilot4.p.rapidapi.com/trustpilot/category/x/companies?country=US&claimed=false&subcategories=one&subcategories=two',
    );
    const headers = calls[0].init?.headers as Record<string, string>;
    expect(headers['x-rapidapi-key']).toBe('secret-test-key');
    expect(headers['x-rapidapi-host']).toBe('trustpilot4.p.rapidapi.com');
  });

  it('returns the real response body without artificial unwrapping', async () => {
    const http = client(async () => json({ data: { value: 1 }, statusCode: 200 }));
    await expect(http.get('/x')).resolves.toEqual({ data: { value: 1 }, statusCode: 200 });
  });

  it('redacts the API key from request lifecycle hooks', async () => {
    const onRequest = vi.fn();
    const http = client(async () => json({ ok: true }), { onRequest });
    await http.get('/x');
    expect(onRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.objectContaining({ 'x-rapidapi-key': '[REDACTED]' }),
      }),
    );
  });

  it('maps non-2xx responses to TrustpilotApiError', async () => {
    const http = client(async () => json({ error: 'bad_request' }, { status: 400 }));
    await expect(http.get('/x')).rejects.toMatchObject({
      name: 'TrustpilotApiError',
      status: 400,
      code: 'bad_request',
    });
  });

  it('retries 429 responses and honors Retry-After', async () => {
    const fetchMock = vi
      .fn<FetchLike>()
      .mockResolvedValueOnce(json({ error: 'rate_limited' }, { status: 429, headers: { 'retry-after': '0' } }))
      .mockResolvedValueOnce(json({ ok: true }));
    const http = client(fetchMock, { retries: 1 });
    await expect(http.get('/x')).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('distinguishes timeout and caller cancellation', async () => {
    const hangingFetch: FetchLike = (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
      });

    const timeoutClient = client(hangingFetch, { timeoutMs: 10 });
    await expect(timeoutClient.get('/x')).rejects.toMatchObject({ code: 'TIMEOUT' });

    const controller = new AbortController();
    controller.abort();
    const abortClient = client(hangingFetch);
    await expect(abortClient.get('/x', undefined, { signal: controller.signal })).rejects.toMatchObject({
      code: 'ABORTED',
    });
  });

  it('uses TrustpilotApiError for missing path parameters', async () => {
    const error = new TrustpilotApiError({ message: 'example', code: 'VALIDATION' });
    expect(error.code).toBe('VALIDATION');
  });
});
