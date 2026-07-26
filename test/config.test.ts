import { describe, expect, it } from 'vitest';
import { DEFAULT_BASE_URL, DEFAULT_HOST, DEFAULT_RETRIES, DEFAULT_TIMEOUT_MS, resolveConfig } from '../src/config';
import { TrustpilotApiError } from '../src/errors';

const noopFetch = async () => new Response('{}');

describe('resolveConfig', () => {
  it('defaults to the RapidAPI Trustpilot host', () => {
    const config = resolveConfig({ apiKey: 'test', fetch: noopFetch });
    expect(config.baseUrl).toBe(DEFAULT_BASE_URL);
    expect(config.host).toBe(DEFAULT_HOST);
    expect(config.timeoutMs).toBe(DEFAULT_TIMEOUT_MS);
    expect(config.retries).toBe(DEFAULT_RETRIES);
  });

  it('supports a custom direct base URL without the RapidAPI host header', () => {
    const config = resolveConfig({
      apiKey: 'test',
      baseUrl: 'https://proxy.example.test/api/',
      host: false,
      fetch: noopFetch,
    });
    expect(config.baseUrl).toBe('https://proxy.example.test/api');
    expect(config.host).toBeUndefined();
  });

  it('throws a uniform config error without an API key', () => {
    expect(() => resolveConfig({ apiKey: '', fetch: noopFetch })).toThrow(TrustpilotApiError);
  });

  it('rejects invalid retry and timeout values', () => {
    expect(() => resolveConfig({ apiKey: 'test', retries: -1, fetch: noopFetch })).toThrow(TrustpilotApiError);
    expect(() => resolveConfig({ apiKey: 'test', timeoutMs: 0, fetch: noopFetch })).toThrow(TrustpilotApiError);
  });
});
