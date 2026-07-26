/** Minimal `fetch` shape used by the SDK. */
export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

/** Values accepted by the query serializer. Arrays become repeated parameters. */
export type QueryValue = string | number | boolean | null | undefined | ReadonlyArray<string | number | boolean>;

export type QueryParams = Record<string, QueryValue>;

export interface RetryInfo {
  attempt: number;
  method: string;
  url: string;
  status?: number;
  error?: unknown;
  delayMs: number;
}

/** Controls supported by every resource method. */
export interface RequestOverrides {
  signal?: AbortSignal;
  headers?: Record<string, string>;
  timeoutMs?: number;
  retries?: number;
}

export interface RequestOptions extends RequestOverrides {
  method?: string;
  path: string;
  query?: QueryParams;
  body?: unknown;
}

export interface TrustpilotClientConfig {
  /**
   * Sent as `x-rapidapi-key`. Falls back to TRUSTPILOT_API_KEY,
   * TRUSTPILOT_RAPIDAPI_KEY, or RAPIDAPI_KEY in Node.
   */
  apiKey?: string;
  /** Defaults to `https://trustpilot4.p.rapidapi.com`. */
  baseUrl?: string;
  /**
   * Value for `x-rapidapi-host`. Defaults to `trustpilot4.p.rapidapi.com`.
   * Set to `false` when `baseUrl` points at a direct proxy that does not need it.
   */
  host?: string | false;
  /** Per-request timeout. Default `30000`. */
  timeoutMs?: number;
  /** Retry count for 429, 5xx, timeout, and network failures. Default `2`. */
  retries?: number;
  /** Exponential backoff base in milliseconds. Default `500`. */
  retryDelayMs?: number;
  /** Extra headers merged into every request. */
  headers?: Record<string, string>;
  /** Injectable fetch implementation. Defaults to `globalThis.fetch`. */
  fetch?: FetchLike;
  /** User-Agent value used outside restricted browser environments. */
  userAgent?: string;
  /** Request lifecycle logger. API keys are never included in debug output. */
  debug?: boolean | ((message: string, detail?: unknown) => void);
  /** Called before a request. Sensitive header values are redacted. */
  onRequest?: (info: { method: string; url: string; headers: Record<string, string> }) => void;
  onResponse?: (info: { method: string; url: string; status: number; durationMs: number }) => void;
  onRetry?: (info: RetryInfo) => void;
}
