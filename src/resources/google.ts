import type { RequestOverrides } from '../types/common';
import type { GoogleBusinessReviewsResponse } from '../types/api';
import { requireText, Resource } from './base';

/** Google Business review enrichment exposed by the same RapidAPI product. */
export class GoogleResource extends Resource {
  /** Top Google Business reviews for a business query. */
  businessReviews(query: string, options?: RequestOverrides): Promise<GoogleBusinessReviewsResponse> {
    return this.client.get<GoogleBusinessReviewsResponse>(
      '/business/reviews',
      { q: requireText(query, 'query') },
      options,
    );
  }
}
