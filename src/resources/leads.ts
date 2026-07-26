import type { RequestOverrides } from '../types/common';
import type { LeadListParams, LeadListResponse, WeakReplyParams } from '../types/api';
import { Resource } from './base';

/** Sales-prospecting shortcuts over the persisted Trustpilot dataset. */
export class LeadsResource extends Resource {
  /** Generic filterable lead listing. */
  list(params: LeadListParams = {}, options?: RequestOverrides): Promise<LeadListResponse> {
    return this.client.get<LeadListResponse>('/trustpilot/data/leads', leadQuery(params), options);
  }

  /** Unclaimed businesses; the API defaults to leads with an email address. */
  unclaimed(params: LeadListParams = {}, options?: RequestOverrides): Promise<LeadListResponse> {
    return this.client.get<LeadListResponse>('/trustpilot/data/leads/unclaimed', leadQuery(params), options);
  }

  /** Businesses with a weak or slow reply pattern. */
  weakReply(params: WeakReplyParams = {}, options?: RequestOverrides): Promise<LeadListResponse> {
    return this.client.get<LeadListResponse>('/trustpilot/data/leads/weak-reply', leadQuery(params), options);
  }
}

function leadQuery(params: WeakReplyParams | LeadListParams) {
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
    validEmailOnly: params.validEmailOnly,
    validPhoneOnly: params.validPhoneOnly,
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
    minLat: params.minLat,
    maxLat: params.maxLat,
    minLng: params.minLng,
    maxLng: params.maxLng,
    page: params.page,
    limit: params.limit,
    sortBy: params.sortBy,
    order: params.order,
    fields: params.fields,
  };
}
