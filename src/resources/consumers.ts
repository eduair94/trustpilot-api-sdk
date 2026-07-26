import type { RequestOverrides } from '../types/common';
import type { ConsumerReviewsParams, ConsumerReviewsResponse } from '../types/api';
import { buildPath, requireText, Resource } from './base';

/** Consumer-side review history. */
export class ConsumersResource extends Resource {
  /** Paginated reviews written by a Trustpilot consumer. */
  reviews(params: ConsumerReviewsParams, options?: RequestOverrides): Promise<ConsumerReviewsResponse> {
    const consumerId = requireText(params.consumerId, 'consumerId');
    return this.client.get<ConsumerReviewsResponse>(
      buildPath('/trustpilot/consumer/{consumerId}/reviews', { consumerId }),
      { page: params.page },
      options,
    );
  }
}
