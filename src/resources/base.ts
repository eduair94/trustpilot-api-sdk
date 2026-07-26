import type { TrustpilotHttpClient } from '../core';
import { TrustpilotApiError } from '../errors';

export abstract class Resource {
  constructor(protected readonly client: TrustpilotHttpClient) {}
}

export function buildPath(template: string, params: Record<string, string | number>): string {
  return template.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    const value = params[key];
    if (value === undefined || value === null || String(value).length === 0) {
      throw new TrustpilotApiError({
        message: `Missing path parameter "${key}" for "${template}".`,
        code: 'VALIDATION',
      });
    }
    return encodeURIComponent(String(value));
  });
}

export function requireText(value: string, name: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new TrustpilotApiError({ message: `${name} must be a non-empty string.`, code: 'VALIDATION' });
  }
  return value.trim();
}
