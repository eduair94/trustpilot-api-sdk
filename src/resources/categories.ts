import type { RequestOverrides } from '../types/common';
import type {
  AllCategoriesParams,
  AllCategoriesResponse,
  CategoryFilterParams,
  CategoryResponse,
  CategorySearchParams,
  CategorySearchResponse,
} from '../types/api';
import { buildPath, requireText, Resource } from './base';

/** Category catalogue, lookup, and category-company listings. */
export class CategoriesResource extends Resource {
  /** Search category slugs by term. */
  search(params: CategorySearchParams, options?: RequestOverrides): Promise<CategorySearchResponse> {
    return this.client.get<CategorySearchResponse>(
      '/trustpilot/categories/search',
      { query: requireText(params.query, 'query') },
      options,
    );
  }

  /** Category details plus the default company listing. */
  get(params: CategoryFilterParams, options?: RequestOverrides): Promise<CategoryResponse> {
    return this.requestCategory('/trustpilot/category/{categoryId}', params, options);
  }

  /** Filter companies inside a category. */
  companies(params: CategoryFilterParams, options?: RequestOverrides): Promise<CategoryResponse> {
    return this.requestCategory('/trustpilot/category/{categoryId}/companies', params, options);
  }

  /** Recently reviewed companies (forces the upstream latest-review sort). */
  recent(params: CategoryFilterParams, options?: RequestOverrides): Promise<CategoryResponse> {
    return this.requestCategory('/trustpilot/category/{categoryId}/recent', params, options);
  }

  /** Newest companies (forces the upstream latest-company sort). */
  newest(params: CategoryFilterParams, options?: RequestOverrides): Promise<CategoryResponse> {
    return this.requestCategory('/trustpilot/category/{categoryId}/newest', params, options);
  }

  /** Entire category tree. Defaults to the API's rich projected view. */
  all(params: AllCategoriesParams = {}, options?: RequestOverrides): Promise<AllCategoriesResponse> {
    return this.client.get<AllCategoriesResponse>(
      '/trustpilot/categories/all',
      { forceRefresh: params.forceRefresh, raw: params.raw },
      options,
    );
  }

  private requestCategory(
    template: string,
    params: CategoryFilterParams,
    options?: RequestOverrides,
  ): Promise<CategoryResponse> {
    const categoryId = requireText(params.categoryId, 'categoryId');
    return this.client.get<CategoryResponse>(
      buildPath(template, { categoryId }),
      {
        page: params.page,
        country: params.country,
        claimed: params.claimed,
        sort: params.sort,
        trustScore: params.trustScore,
        subcategories: params.subcategories,
        location: params.location,
        variant: params.variant,
      },
      options,
    );
  }
}
