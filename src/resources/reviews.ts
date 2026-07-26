import type { RequestOverrides } from '../types/common';
import type {
  CompanyReviewsParams,
  CompanyReviewsResponse,
  FilteredReviewsResponse,
  ReviewCountParams,
  ReviewCountResponse,
  ReviewFilterParams,
} from '../types/api';
import { requireText, Resource } from './base';

/** Company review pages, filtered review pages, and review counts. */
export class ReviewsResource extends Resource {
  /** Company reviews plus the business page model. `GET /` */
  list(params: CompanyReviewsParams, options?: RequestOverrides): Promise<CompanyReviewsResponse> {
    return this.client.get<CompanyReviewsResponse>(
      '/',
      {
        domain: requireText(params.domain, 'domain'),
        page: params.page,
        subdomain: params.subdomain,
      },
      options,
    );
  }

  /** Experimental advanced review filtering. */
  filtered(params: ReviewFilterParams, options?: RequestOverrides): Promise<FilteredReviewsResponse> {
    return this.client.get<FilteredReviewsResponse>('/trustpilot/feedbacks/filtered', reviewQuery(params), options);
  }

  /** Count reviews matching the supplied company filters. */
  count(params: ReviewCountParams, options?: RequestOverrides): Promise<ReviewCountResponse> {
    return this.client.get<ReviewCountResponse>('/trustpilot/reviews/count', reviewQuery(params), options);
  }
}

function reviewQuery(params: ReviewFilterParams | ReviewCountParams) {
  return {
    domain: requireText(params.domain, 'domain'),
    page: 'page' in params ? params.page : undefined,
    aspects: params.aspects,
    date: params.date,
    languages: params.languages,
    replies: params.replies,
    search: params.search,
    stars: params.stars,
    topics: params.topics,
    verified: params.verified,
  };
}
