import type { RequestOverrides } from '../types/common';
import type {
  CompanyBrowseParams,
  CompanyBrowseResponse,
  CompanyFacetsResponse,
  DatasetStatsParams,
  DatasetStatsResponse,
  RecentlyUpdatedParams,
  RecentlyUpdatedResponse,
  TopCompaniesParams,
  TopCompaniesResponse,
} from '../types/api';
import { Resource } from './base';

/** Mongo-backed company discovery and dataset analytics. */
export class InsightsResource extends Resource {
  /** Rich, filterable browse/search over persisted company snapshots. */
  companies(params: CompanyBrowseParams = {}, options?: RequestOverrides): Promise<CompanyBrowseResponse> {
    return this.client.get<CompanyBrowseResponse>('/trustpilot/insights/companies', browseQuery(params), options);
  }

  /** Aggregated facets matching the same filter grammar as `companies`. */
  facets(params: CompanyBrowseParams = {}, options?: RequestOverrides): Promise<CompanyFacetsResponse> {
    return this.client.get<CompanyFacetsResponse>(
      '/trustpilot/insights/companies/facets',
      browseQuery(params),
      options,
    );
  }

  /** Dataset-wide coverage and freshness snapshot. */
  stats(options?: RequestOverrides): Promise<DatasetStatsResponse>;
  stats(params: DatasetStatsParams, options?: RequestOverrides): Promise<DatasetStatsResponse>;
  stats(
    paramsOrOptions: DatasetStatsParams | RequestOverrides = {},
    options?: RequestOverrides,
  ): Promise<DatasetStatsResponse> {
    const hasRefresh = 'refresh' in paramsOrOptions;
    return this.client.get<DatasetStatsResponse>(
      '/trustpilot/insights/stats',
      hasRefresh ? { refresh: (paramsOrOptions as DatasetStatsParams).refresh } : undefined,
      hasRefresh ? options : (paramsOrOptions as RequestOverrides),
    );
  }

  /** Highest-ranked persisted companies. */
  topCompanies(params: TopCompaniesParams = {}, options?: RequestOverrides): Promise<TopCompaniesResponse> {
    return this.client.get<TopCompaniesResponse>(
      '/trustpilot/insights/companies/top',
      {
        categoryId: params.categoryId,
        countryCode: params.countryCode,
        minReviews: params.minReviews,
        limit: params.limit,
        refresh: params.refresh,
      },
      options,
    );
  }

  /** Most recently updated company snapshots. */
  recentlyUpdated(params: RecentlyUpdatedParams = {}, options?: RequestOverrides): Promise<RecentlyUpdatedResponse> {
    return this.client.get<RecentlyUpdatedResponse>(
      '/trustpilot/insights/companies/recent',
      { limit: params.limit, sinceMs: params.sinceMs },
      options,
    );
  }
}

function browseQuery(params: CompanyBrowseParams) {
  return {
    q: params.q,
    category: params.category,
    categoryIn: params.categoryIn,
    primaryCategory: params.primaryCategory,
    excludeCategory: params.excludeCategory,
    country: params.country,
    countryIn: params.countryIn,
    city: params.city,
    minTrustScore: params.minTrustScore,
    maxTrustScore: params.maxTrustScore,
    minReviews: params.minReviews,
    maxReviews: params.maxReviews,
    minStars: params.minStars,
    maxStars: params.maxStars,
    minReviews12mo: params.minReviews12mo,
    verified: params.verified,
    claimed: params.claimed,
    isUsingPaidFeatures: params.isUsingPaidFeatures,
    isAskingForReviews: params.isAskingForReviews,
    verifiedByGoogle: params.verifiedByGoogle,
    hasEmail: params.hasEmail,
    hasPhone: params.hasPhone,
    hasWebsite: params.hasWebsite,
    hasSocial: params.hasSocial,
    hasAddress: params.hasAddress,
    noEmail: params.noEmail,
    noWebsite: params.noWebsite,
    noSocial: params.noSocial,
    minReplyPercentage: params.minReplyPercentage,
    maxReplyPercentage: params.maxReplyPercentage,
    minAvgDaysToReply: params.minAvgDaysToReply,
    maxAvgDaysToReply: params.maxAvgDaysToReply,
    language: params.language,
    tag: params.tag,
    socialPlatform: params.socialPlatform,
    updatedSince: params.updatedSince,
    firstSeenSince: params.firstSeenSince,
    notSeenSince: params.notSeenSince,
    createdSince: params.createdSince,
    page: params.page,
    limit: params.limit,
    sortBy: params.sortBy,
    order: params.order,
    fields: params.fields,
    refresh: params.refresh,
  };
}
