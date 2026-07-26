import type { RequestOverrides } from '../types/common';
import type { HealthResponse } from '../types/api';
import { Resource } from './base';

/** Service health and diagnostics. */
export class HealthResource extends Resource {
  check(options?: RequestOverrides): Promise<HealthResponse> {
    return this.client.get<HealthResponse>('/trustpilot/health', undefined, options);
  }
}
