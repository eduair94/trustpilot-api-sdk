import { resolveConfig, type ResolvedConfig } from './config';
import { TrustpilotApiError } from './errors';
import type { QueryParams, QueryValue, RequestOptions, RequestOverrides, TrustpilotClientConfig } from './types/common';

/** Native-fetch HTTP transport shared by every resource namespace. */
export class TrustpilotHttpClient {
  readonly config: ResolvedConfig;

  constructor(config: TrustpilotClientConfig = {}) {
    this.config = resolveConfig(config);
  }

  async request<T = unknown>(options: RequestOptions): Promise<T> {
    const method = (options.method ?? 'GET').toUpperCase();
    const url = this.buildUrl(options.path, options.query);
    const cfg = this.config;
    if (options.signal?.aborted) {
      throw new TrustpilotApiError({
        message: 'Request aborted by caller.',
        code: 'ABORTED',
        url,
      });
    }
    const headers: Record<string, string> = {
      accept: 'application/json',
      'x-rapidapi-key': cfg.apiKey,
      'user-agent': cfg.userAgent,
      ...cfg.headers,
      ...options.headers,
    };
    if (cfg.host) headers['x-rapidapi-host'] = cfg.host;

    let body: string | undefined;
    if (options.body !== undefined && options.body !== null) {
      body = typeof options.body === 'string' ? options.body : JSON.stringify(options.body);
      if (!hasHeader(headers, 'content-type')) headers['content-type'] = 'application/json';
    }

    const safeHeaders = redactSensitiveHeaders(headers);
    cfg.onRequest?.({ method, url, headers: safeHeaders });
    cfg.debug?.(`→ ${method} ${url}`);

    const retries = options.retries ?? cfg.retries;
    const maxAttempts = Math.max(1, retries + 1);
    let lastError: TrustpilotApiError | undefined;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const startedAt = Date.now();
      const controller = new AbortController();
      const externalSignal = options.signal;
      const onExternalAbort = () => controller.abort();
      if (externalSignal) {
        if (externalSignal.aborted) controller.abort();
        else externalSignal.addEventListener('abort', onExternalAbort, { once: true });
      }

      let timedOut = false;
      const timeoutMs = options.timeoutMs ?? cfg.timeoutMs;
      const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);

      let response: Response;
      try {
        response = await cfg.fetch(url, { method, headers, body, signal: controller.signal });
      } catch (cause) {
        clearTimeout(timer);
        externalSignal?.removeEventListener('abort', onExternalAbort);

        if (externalSignal?.aborted) {
          throw new TrustpilotApiError({
            message: 'Request aborted by caller.',
            code: 'ABORTED',
            url,
            cause,
          });
        }

        lastError = new TrustpilotApiError({
          message: timedOut ? `Request timed out after ${timeoutMs}ms.` : `Network error: ${errorMessage(cause)}`,
          code: timedOut ? 'TIMEOUT' : 'NETWORK',
          url,
          cause,
        });

        if (attempt < maxAttempts - 1) {
          const delayMs = this.backoff(attempt);
          cfg.onRetry?.({ attempt: attempt + 1, method, url, error: lastError, delayMs });
          cfg.debug?.(`retry ${attempt + 1} after ${delayMs}ms (${lastError.code})`);
          await sleep(delayMs);
          continue;
        }
        throw lastError;
      }

      clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);
      const durationMs = Date.now() - startedAt;
      cfg.onResponse?.({ method, url, status: response.status, durationMs });
      cfg.debug?.(`← ${response.status} ${method} ${url} (${durationMs}ms)`);

      if ((response.status === 429 || response.status >= 500) && attempt < maxAttempts - 1) {
        const retryAfterMs = parseRetryAfter(response.headers.get('retry-after'));
        await response.arrayBuffer().catch(() => undefined);
        const delayMs = Math.max(this.backoff(attempt), retryAfterMs ?? 0);
        cfg.onRetry?.({ attempt: attempt + 1, method, url, status: response.status, delayMs });
        cfg.debug?.(`retry ${attempt + 1} after ${delayMs}ms (HTTP ${response.status})`);
        await sleep(delayMs);
        continue;
      }

      const parsed = await parseBody(response);
      if (!response.ok) {
        const retryAfterMs = parseRetryAfter(response.headers.get('retry-after'));
        throw new TrustpilotApiError({
          message: bodyMessage(parsed) ?? `HTTP ${response.status} ${response.statusText}`.trim(),
          status: response.status,
          code: bodyCode(parsed),
          url,
          body: parsed,
          retryAfterMs,
        });
      }
      return parsed as T;
    }

    throw lastError ?? new TrustpilotApiError({ message: 'Request failed.', code: 'NETWORK', url });
  }

  get<T>(path: string, query?: QueryParams, options?: RequestOverrides): Promise<T> {
    return this.request<T>({ method: 'GET', path, query, ...options });
  }

  buildUrl(path: string, query?: QueryParams): string {
    const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+/, '')}`;
    const url = new URL(`${this.config.baseUrl}${normalizedPath}`);
    if (query) {
      for (const [key, value] of Object.entries(query)) appendQuery(url, key, value);
    }
    return url.toString();
  }

  private backoff(attempt: number): number {
    const base = this.config.retryDelayMs * 2 ** attempt;
    return Math.round(base + Math.random() * Math.min(250, Math.max(1, base * 0.25)));
  }
}

function appendQuery(url: URL, key: string, value: QueryValue): void {
  if (value === undefined || value === null) return;
  if (Array.isArray(value)) {
    for (const entry of value) url.searchParams.append(key, String(entry));
    return;
  }
  url.searchParams.append(key, String(value));
}

function hasHeader(headers: Record<string, string>, name: string): boolean {
  const lower = name.toLowerCase();
  return Object.keys(headers).some((key) => key.toLowerCase() === lower);
}

function redactSensitiveHeaders(headers: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(headers).map(([key, value]) => [
      key,
      /api[-_]?key|authorization|cookie/i.test(key) ? '[REDACTED]' : value,
    ]),
  );
}

async function parseBody(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function bodyMessage(body: unknown): string | undefined {
  if (!body || typeof body !== 'object') return typeof body === 'string' ? body : undefined;
  const record = body as Record<string, unknown>;
  const value = record.message ?? record.error;
  return typeof value === 'string' ? value : undefined;
}

function bodyCode(body: unknown): string | undefined {
  if (!body || typeof body !== 'object') return undefined;
  const record = body as Record<string, unknown>;
  const value = record.code ?? record.error;
  return typeof value === 'string' ? value : undefined;
}

function parseRetryAfter(value: string | null): number | undefined {
  if (!value) return undefined;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const at = Date.parse(value);
  return Number.isNaN(at) ? undefined : Math.max(0, at - Date.now());
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
