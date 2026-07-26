import { TrustpilotApiError } from './errors';
import type { FetchLike, RetryInfo, TrustpilotClientConfig } from './types/common';

export const DEFAULT_BASE_URL = 'https://trustpilot4.p.rapidapi.com';
export const DEFAULT_HOST = 'trustpilot4.p.rapidapi.com';
export const DEFAULT_USER_AGENT = '@checkleaked/trustpilot-api';
export const DEFAULT_TIMEOUT_MS = 30_000;
export const DEFAULT_RETRIES = 2;
export const DEFAULT_RETRY_DELAY_MS = 500;

export interface ResolvedConfig {
  apiKey: string;
  baseUrl: string;
  host?: string;
  timeoutMs: number;
  retries: number;
  retryDelayMs: number;
  headers: Record<string, string>;
  fetch: FetchLike;
  userAgent: string;
  debug?: (message: string, detail?: unknown) => void;
  onRequest?: (info: { method: string; url: string; headers: Record<string, string> }) => void;
  onResponse?: (info: { method: string; url: string; status: number; durationMs: number }) => void;
  onRetry?: (info: RetryInfo) => void;
}

function readEnvKey(): string | undefined {
  if (typeof process === 'undefined' || !process.env) return undefined;
  return process.env.TRUSTPILOT_API_KEY || process.env.TRUSTPILOT_RAPIDAPI_KEY || process.env.RAPIDAPI_KEY || undefined;
}

function nonNegativeInteger(value: number | undefined, fallback: number, name: string): number {
  const resolved = value ?? fallback;
  if (!Number.isInteger(resolved) || resolved < 0) {
    throw new TrustpilotApiError({ message: `${name} must be a non-negative integer.`, code: 'CONFIG' });
  }
  return resolved;
}

export function resolveConfig(config: TrustpilotClientConfig = {}): ResolvedConfig {
  const apiKey = config.apiKey || readEnvKey();
  if (typeof apiKey !== 'string' || apiKey.trim().length === 0) {
    throw new TrustpilotApiError({
      message: 'A non-empty `apiKey` is required (or set TRUSTPILOT_API_KEY / RAPIDAPI_KEY).',
      code: 'CONFIG',
    });
  }

  const fetchImpl = config.fetch ?? (globalThis.fetch as FetchLike | undefined);
  if (typeof fetchImpl !== 'function') {
    throw new TrustpilotApiError({
      message: 'No global `fetch` found. Provide `config.fetch` or run on Node >= 18.',
      code: 'CONFIG',
    });
  }

  const timeoutMs = nonNegativeInteger(config.timeoutMs, DEFAULT_TIMEOUT_MS, 'timeoutMs');
  if (timeoutMs === 0) {
    throw new TrustpilotApiError({ message: 'timeoutMs must be greater than zero.', code: 'CONFIG' });
  }

  const debug =
    config.debug === true
      ? (message: string, detail?: unknown) => console.error(`[trustpilot-api] ${message}`, detail ?? '')
      : typeof config.debug === 'function'
        ? config.debug
        : undefined;

  return {
    apiKey,
    baseUrl: (config.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, ''),
    host: config.host === false ? undefined : (config.host ?? DEFAULT_HOST),
    timeoutMs,
    retries: nonNegativeInteger(config.retries, DEFAULT_RETRIES, 'retries'),
    retryDelayMs: nonNegativeInteger(config.retryDelayMs, DEFAULT_RETRY_DELAY_MS, 'retryDelayMs'),
    headers: config.headers ?? {},
    fetch: fetchImpl,
    userAgent: config.userAgent ?? DEFAULT_USER_AGENT,
    debug,
    onRequest: config.onRequest,
    onResponse: config.onResponse,
    onRetry: config.onRetry,
  };
}
