import type { RequestOverrides } from '../types/common';
import type {
  CompanyProfileParams,
  CompanyProfileResponse,
  CompanySearchParams,
  CompanySearchResponse,
  SearchSuggestionsParams,
  SearchSuggestionsResponse,
  SemanticSuggestionsParams,
  SemanticSuggestionsResponse,
} from '../types/api';
import { requireText, Resource } from './base';

/** Company lookup, search, autocomplete, and semantic discovery. */
export class CompaniesResource extends Resource {
  /** Search Trustpilot business units by keyword. */
  search(params: CompanySearchParams, options?: RequestOverrides): Promise<CompanySearchResponse> {
    return this.client.get<CompanySearchResponse>(
      '/trustpilot/businessunits/search',
      {
        query: requireText(params.query, 'query'),
        page: params.page,
        perPage: params.perPage,
        sortBy: params.sortBy,
        country: params.country,
        locale: params.locale,
        min_rating: params.min_rating,
        min_review_count: params.min_review_count,
      },
      options,
    );
  }

  /** Full company profile with optional Google Business enrichment. */
  profile(params: CompanyProfileParams, options?: RequestOverrides): Promise<CompanyProfileResponse> {
    return this.client.get<CompanyProfileResponse>(
      '/trustpilot/company/details',
      { domain: requireText(params.domain, 'domain'), google: params.google },
      options,
    );
  }

  /** Trustpilot search autocomplete suggestions. */
  suggestions(params: SearchSuggestionsParams, options?: RequestOverrides): Promise<SearchSuggestionsResponse> {
    return this.client.get<SearchSuggestionsResponse>(
      '/trustpilot/suggestions',
      { query: requireText(params.query, 'query'), locale: params.locale },
      options,
    );
  }

  /** Country-scoped curated semantic suggestions. */
  semanticSuggestions(
    params: SemanticSuggestionsParams,
    options?: RequestOverrides,
  ): Promise<SemanticSuggestionsResponse> {
    return this.client.get<SemanticSuggestionsResponse>(
      '/trustpilot/businessunits/semantic-suggestions',
      {
        countryCode: requireText(params.countryCode, 'countryCode').toUpperCase(),
        query: requireText(params.query, 'query'),
        raw: params.raw,
      },
      options,
    );
  }
}
