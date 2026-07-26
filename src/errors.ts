export interface TrustpilotApiErrorInit {
  message: string;
  status?: number;
  code?: string;
  url?: string;
  body?: unknown;
  retryAfterMs?: number;
  cause?: unknown;
}

/** Uniform error thrown for configuration, transport, and HTTP failures. */
export class TrustpilotApiError extends Error {
  readonly status?: number;
  readonly code?: string;
  readonly url?: string;
  readonly body?: unknown;
  readonly retryAfterMs?: number;

  constructor(init: TrustpilotApiErrorInit) {
    super(init.message);
    this.name = 'TrustpilotApiError';
    this.status = init.status;
    this.code = init.code;
    this.url = init.url;
    this.body = init.body;
    this.retryAfterMs = init.retryAfterMs;
    if (init.cause !== undefined) {
      (this as { cause?: unknown }).cause = init.cause;
    }
    Object.setPrototypeOf(this, new.target.prototype);
  }

  get isRateLimit(): boolean {
    return this.status === 429;
  }

  get isServerError(): boolean {
    return typeof this.status === 'number' && this.status >= 500;
  }

  get isTimeout(): boolean {
    return this.code === 'TIMEOUT';
  }
}
