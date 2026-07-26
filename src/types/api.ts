import type { RequestOverrides } from './common';

export type UnknownRecord = Record<string, unknown>;

/** Common response envelope used by the newer live-scraping routes. */
export interface ApiEnvelope<T> {
  data: T;
  statusCode: number;
  endpoint?: string;
  fromCache?: boolean;
  [key: string]: unknown;
}

export type TrustpilotLocale =
  | 'da-DK'
  | 'de-AT'
  | 'de-CH'
  | 'de-DE'
  | 'en-AU'
  | 'en-CA'
  | 'en-GB'
  | 'en-IE'
  | 'en-NZ'
  | 'en-US'
  | 'es-ES'
  | 'fi-FI'
  | 'fr-BE'
  | 'nl-BE'
  | 'fr-FR'
  | 'it-IT'
  | 'ja-JP'
  | 'nb-NO'
  | 'nl-NL'
  | 'pl-PL'
  | 'pt-BR'
  | 'pt-PT'
  | 'sv-SE';

// ---------------------------------------------------------------------------
// Search and company profiles
// ---------------------------------------------------------------------------

export interface CompanySearchParams {
  query: string;
  page?: number;
  perPage?: number;
  sortBy?: string;
  country?: string;
  locale?: TrustpilotLocale;
  min_rating?: number;
  min_review_count?: number;
}

export interface BusinessUnitCategory {
  id: string;
  name: string;
  primary: boolean;
}

export interface BusinessUnitAddress {
  city: string | null;
  street: string | null;
  postcode: string | null;
  countryCode: string | null;
  country: string | null;
  coordinates?: { lat: number; lon: number };
  approximateArea?: number[][];
}

export interface BusinessUnitSearchItem {
  businessUnitId: string;
  categories: BusinessUnitCategory[];
  displayName: string;
  identifyingName: string;
  countryCode: string;
  address: BusinessUnitAddress;
  logoUrl: string | null;
  predictedTopCategory: unknown | null;
  score: { trustScore: number; stars: number };
  numberOfReviews: number;
  websiteUrl: string;
  verified: boolean;
  phone: string | null;
  email: string | null;
}

export interface CompanySearchData {
  searchMode: string;
  totalHits: number;
  totalPages: number;
  businessUnits: BusinessUnitSearchItem[];
}

export type CompanySearchResponse = ApiEnvelope<CompanySearchData>;

export interface CompanyProfileParams {
  domain: string;
  /** Include the best-effort Google Business enrichment. */
  google?: boolean;
}

export interface TrustpilotCompanyRating {
  trustScore: number;
  stars: number;
  numberOfReviews: number;
  starsDistribution?: Record<string, number>;
  numberOfReviewsInLast12Months?: number | null;
  trend?: string | null;
}

export interface TrustpilotCompanyContact {
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  address?: {
    city?: string | null;
    country?: string | null;
    countryCode?: string | null;
    street?: string | null;
    postcode?: string | null;
    region?: string | null;
    latitude?: number | null;
    longitude?: number | null;
  };
}

export interface TrustpilotCompanyActivity {
  isUsingPaidFeatures?: boolean | null;
  isAskingForReviews?: boolean | null;
  claimedDate?: string | null;
  verification?: {
    verifiedByGoogle?: boolean | null;
    verifiedBusiness?: boolean | null;
    verifiedPaymentMethod?: boolean | null;
    verificationLevel?: string | null;
  } | null;
  replyBehavior?: {
    averageDaysToReply?: number | null;
    lastReplyToNegativeReviewDate?: string | null;
    replyPercentage?: number | null;
    totalNegativeReviews?: number | null;
  } | null;
  hasBusinessUnitMergeHistory?: boolean | null;
}

export interface TrustpilotCompanyDetails {
  businessUnitId: string;
  identifyingName: string;
  displayName: string;
  shortDisplayName?: string | null;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  profileUrl?: string | null;
  verified: boolean;
  claimed?: boolean;
  categories: Array<{ id: string; name: string; primary?: boolean }>;
  rating: TrustpilotCompanyRating;
  contact: TrustpilotCompanyContact;
  countryCode?: string | null;
  createdAt?: string | null;
  description?: string | null;
  aboutUs?: string | null;
  tags?: string[];
  socialLinks?: Array<{ platform: string; url: string }>;
  languages?: string[];
  activity?: TrustpilotCompanyActivity;
}

export interface GooglePlaceInfo {
  place_id?: string;
  name?: string;
  rating?: number;
  reviews_count?: number;
  [key: string]: unknown;
}

export interface GoogleBusinessReview {
  author_name?: string;
  author_url?: string;
  profile_photo_url?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
  time?: number;
  [key: string]: unknown;
}

export interface GoogleBusinessReviewsResponse {
  place_info?: GooglePlaceInfo;
  reviews?: GoogleBusinessReview[];
  source?: string;
  [key: string]: unknown;
}

export type CompanyProfileResponse = ApiEnvelope<TrustpilotCompanyDetails> & {
  googlePlaces?: GoogleBusinessReviewsResponse | null;
};

export interface CategorySearchParams {
  query: string;
}

export interface CategorySearchItem {
  categoryId: string;
  displayName: string;
  topLevelCategoryId: string;
}

export type CategorySearchResponse = ApiEnvelope<{ categories: CategorySearchItem[] }>;

export interface SearchSuggestionsParams {
  query: string;
  locale?: TrustpilotLocale;
}

export type SearchSuggestionsResponse = ApiEnvelope<{ suggestions: Array<{ query: string }> }>;

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

export interface CompanyReviewsParams {
  domain: string;
  page: number;
  /** Country subdomain such as `dk` or `es`. */
  subdomain?: string;
}

export interface ReviewFilterParams {
  domain: string;
  page?: number;
  aspects?: string | string[];
  date?: string;
  languages?: string | string[];
  replies?: boolean;
  search?: string;
  stars?: string | number | ReadonlyArray<string | number>;
  topics?: string | string[];
  verified?: boolean;
}

export type ReviewCountParams = Omit<ReviewFilterParams, 'page'>;

export interface TrustpilotReviewVerification {
  isVerified: boolean;
  createdDateTime?: string | null;
  reviewSourceName?: string | null;
  verificationSource?: string | null;
  verificationLevel?: string | null;
  hasDachExclusion?: boolean;
}

export interface TrustpilotReview {
  id: string;
  filtered: boolean;
  isPending: boolean;
  text: string;
  rating: number;
  labels?: {
    merged?: unknown | null;
    verification?: TrustpilotReviewVerification | null;
    [key: string]: unknown;
  };
  title: string;
  likes: number;
  source: string;
  dates: {
    experiencedDate?: string | null;
    publishedDate: string;
    updatedDate?: string | null;
    submittedDate?: string | null;
  };
  report?: unknown | null;
  hasUnhandledReports: boolean;
  consumer: {
    id: string;
    displayName: string;
    imageUrl?: string | null;
    numberOfReviews: number;
    countryCode?: string | null;
    hasImage?: boolean;
    isVerified?: boolean;
  };
  reply?: {
    message?: string;
    publishedDate?: string;
    updatedDate?: string | null;
    [key: string]: unknown;
  } | null;
  consumersReviewCountOnSameDomain?: number | null;
  consumersReviewCountOnSameLocation?: number | null;
  productReviews?: unknown[];
  language?: string;
  location?: unknown | null;
}

export interface LegacyBusinessUnit {
  id: string;
  displayName: string;
  identifyingName: string;
  numberOfReviews: number;
  numberOfReviewsLast12Months?: number;
  trustScore: number;
  websiteUrl?: string;
  websiteTitle?: string;
  profileImageUrl?: string;
  customHeaderUrl?: string;
  stars: number;
  categories: Array<{
    id: string;
    name: string;
    rank?: string;
    cardinality?: string;
    isPrimary?: boolean;
  }>;
  isClaimed?: boolean;
  isClosed?: boolean;
  isTemporarilyClosed?: boolean;
  countryCode?: string;
  contactInfo?: {
    email?: string | null;
    address?: string | null;
    city?: string | null;
    country?: string | null;
    phone?: string | null;
    zipCode?: string | null;
  };
  activity?: UnknownRecord;
  [key: string]: unknown;
}

export interface ReviewFilters {
  hasActiveFilters: boolean;
  totalNumberOfReviews: number;
  totalNumberOfFilteredReviews: number;
  pagination: {
    currentPage: number;
    perPage: number;
    totalCount: number;
    totalPages: number;
  };
  selected?: UnknownRecord;
  reviewStatistics?: UnknownRecord;
}

export interface TrustpilotReviewPage {
  pageUrl: string;
  businessUnit: LegacyBusinessUnit;
  reviews: TrustpilotReview[];
  relevantReviews?: TrustpilotReview[];
  aiSummaryReviews?: TrustpilotReview[];
  filters: ReviewFilters;
  seoData?: UnknownRecord;
  aiSummary?: { summary: string; modelVersion?: string } | null;
  topicAiSummaries?: Array<{ id: string; topic: string; summary: string }> | null;
  similarBusinessUnits?: UnknownRecord[];
  [key: string]: unknown;
}

/** The legacy `/` endpoint returns this page model directly, without an envelope. */
export interface CompanyReviewsResponse extends TrustpilotReviewPage {
  domain: string;
}

export interface FilteredReviewsResponse {
  domain: string;
  data: {
    pageProps: TrustpilotReviewPage;
    locale?: string;
    translations?: Record<string, string>;
    features?: UnknownRecord;
    [key: string]: unknown;
  };
  statusCode: number;
}

export interface ReviewCountResponse {
  domain: string;
  data: { count: number };
  statusCode: number;
}

// ---------------------------------------------------------------------------
// Categories and consumers
// ---------------------------------------------------------------------------

export type CategorySort = 'recommended' | 'latest_review' | 'latest' | 'trustscore' | 'reviews_count';

export interface CategoryFilterParams {
  categoryId: string;
  page?: number;
  country?: string;
  claimed?: boolean;
  sort?: CategorySort;
  trustScore?: string | number | ReadonlyArray<string | number>;
  subcategories?: string | ReadonlyArray<string>;
  location?: string;
  variant?: string;
}

export interface CategoryReference {
  categoryId: string;
  displayName: string;
  parentId?: string;
  numberOfBusinesses?: number;
  childrenCategories?: string[];
}

export interface CategoryBusiness {
  businessUnitId: string;
  displayName: string;
  identifyingName: string;
  stars: number;
  trustScore: number;
  numberOfReviews: number;
  logoUrl?: string | null;
  location?: { city?: string | null; country?: string | null };
  contact?: UnknownRecord;
  categories?: UnknownRecord[];
  [key: string]: unknown;
}

export interface CategoryPageData {
  pageUrl: string;
  popularCategories?: CategoryReference[];
  newestBusinessUnits?: CategoryBusiness[];
  recentlyReviewedBusinessUnits?: Array<
    CategoryBusiness & {
      review?: {
        id: string;
        rating: number;
        text: string;
        date?: UnknownRecord;
        consumer?: UnknownRecord;
      };
    }
  >;
  country?: string;
  categories?: {
    currentCategory?: CategoryReference;
    subCategories?: CategoryReference[];
    parentCategory?: CategoryReference | null;
    topCategory?: CategoryReference | null;
    siblingCategories?: CategoryReference[];
    categoryLevel?: string;
  };
  countries?: Array<{ countryCode: string; countryName: string }>;
  page?: number;
  filters?: UnknownRecord;
  defaultFilters?: UnknownRecord;
  hasActiveFilters?: boolean;
  businessUnits?: {
    totalHits: number;
    businesses: CategoryBusiness[];
    totalPages: number;
    perPage: number;
  };
  query?: UnknownRecord;
  [key: string]: unknown;
}

export type CategoryResponse = ApiEnvelope<CategoryPageData> & { categoryId?: string };

export interface AllCategoriesParams {
  forceRefresh?: boolean;
  raw?: boolean;
}

export interface CategoryNodeView {
  slug: string;
  name: string;
  url: string;
  subcategoryCount: number;
  subcategories: SubcategoryNodeView[];
}

export interface SubcategoryNodeView {
  slug: string;
  name: string;
  parentSlug: string;
  url: string;
}

export interface CategoryTreeView {
  totalCategories: number;
  totalSubcategories: number;
  categories: CategoryNodeView[];
  locales: Array<{ language: string; locale: string; url: string }>;
  bySlug: Record<string, CategoryNodeView>;
  subBySlug: Record<string, SubcategoryNodeView>;
  pageUrl: string;
}

export interface RawCategoryTree {
  pageUrl: string;
  canonicalUrl?: string;
  categories: UnknownRecord[];
  languages?: UnknownRecord[];
}

export type AllCategoriesResponse = ApiEnvelope<CategoryTreeView | RawCategoryTree>;

export interface SemanticSuggestionsParams {
  countryCode: string;
  query: string;
  raw?: boolean;
}

export interface SemanticSuggestionsView {
  countryCode: string;
  count: number;
  suggestions: Array<{ query: string; slug: string; searchUrl: string }>;
}

export type SemanticSuggestionsResponse = ApiEnvelope<
  SemanticSuggestionsView | { suggestions: Array<{ query: string }> }
>;

export interface ConsumerReviewsParams {
  consumerId: string;
  page?: number;
}

export interface ConsumerReview {
  id: string;
  stars: number;
  title?: string;
  text?: string;
  createdAt: string;
  experiencedAt?: string | null;
  updatedAt?: string | null;
  language?: string;
  likes?: number;
  source?: string;
  filtered?: boolean;
  isPending?: boolean;
  hasUnhandledReports?: boolean;
  consumersReviewCountOnSameDomain?: number | null;
  businessUnitId: string;
  businessDisplayName?: string;
  businessIdentifyingName?: string;
  hasReply?: boolean;
  reply?: {
    message: string;
    publishedDate: string;
    updatedDate?: string | null;
  } | null;
  verified?: boolean;
  verification?: {
    isVerified: boolean;
    level?: string | null;
    source?: string | null;
    reviewSourceName?: string | null;
    createdDateTime?: string | null;
  };
  url?: string;
}

export type ConsumerReviewsResponse = ApiEnvelope<{
  reviews: ConsumerReview[];
  currentPage: number;
  totalPages: number;
  totalReviews: number;
}> & {
  consumerId: string;
  page: number;
};

// ---------------------------------------------------------------------------
// Persisted insights and lead generation
// ---------------------------------------------------------------------------

export interface CompanyFilterParams {
  q?: string;
  category?: string;
  categoryIn?: string | ReadonlyArray<string>;
  primaryCategory?: string;
  excludeCategory?: string | ReadonlyArray<string>;
  country?: string;
  countryIn?: string | ReadonlyArray<string>;
  city?: string;
  minTrustScore?: number | string;
  maxTrustScore?: number | string;
  minReviews?: number | string;
  maxReviews?: number | string;
  minStars?: number | string;
  maxStars?: number | string;
  minReviews12mo?: number | string;
  verified?: boolean;
  claimed?: boolean;
  isUsingPaidFeatures?: boolean;
  isAskingForReviews?: boolean;
  verifiedByGoogle?: boolean;
  hasEmail?: boolean;
  hasPhone?: boolean;
  hasWebsite?: boolean;
  hasSocial?: boolean;
  hasAddress?: boolean;
  validEmailOnly?: boolean;
  validPhoneOnly?: boolean;
  noEmail?: boolean;
  noWebsite?: boolean;
  noSocial?: boolean;
  minReplyPercentage?: number;
  maxReplyPercentage?: number;
  minAvgDaysToReply?: number;
  maxAvgDaysToReply?: number;
  language?: string;
  tag?: string;
  socialPlatform?: string;
  updatedSince?: string;
  firstSeenSince?: string;
  notSeenSince?: string;
  createdSince?: string;
  minLat?: number | string;
  maxLat?: number | string;
  minLng?: number | string;
  maxLng?: number | string;
}

export interface CompanyBrowseParams extends CompanyFilterParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  fields?: string | ReadonlyArray<string>;
  refresh?: boolean;
}

export interface TrustpilotCompanySnapshot {
  businessUnitId: string;
  identifyingName: string;
  displayName: string;
  websiteUrl?: string | null;
  countryCode?: string | null;
  primaryCategoryId?: string | null;
  categories?: Array<{ id: string; name?: string; primary?: boolean }>;
  categoryDetails?: UnknownRecord[];
  trustScore?: number | null;
  stars?: number | null;
  numberOfReviews?: number | null;
  numberOfReviewsInLast12Months?: number | null;
  verified?: boolean;
  claimed?: boolean;
  logoUrl?: string | null;
  profileUrl?: string | null;
  contact?: TrustpilotCompanyContact;
  socialLinks?: Array<{ platform: string; url: string }>;
  activity?: TrustpilotCompanyActivity;
  firstSeenAt?: string;
  lastSeenAt?: string;
  seenCount?: number;
  [key: string]: unknown;
}

export interface PaginatedCompanies {
  items: TrustpilotCompanySnapshot[];
  page: number;
  limit: number;
  total: number | null;
  totalPages: number | null;
  sort?: { field: string; order: 'asc' | 'desc' };
  appliedFilter?: UnknownRecord;
}

export type CompanyBrowseResponse = PaginatedCompanies;

export interface FacetBucket<T = string | boolean | null> {
  _id: T;
  count: number;
  avgTrustScore?: number;
}

export interface CompanyFacetsResponse {
  total: number | null;
  countries: Array<FacetBucket<string | null>>;
  categories: Array<FacetBucket<string | null>>;
  verified: Array<FacetBucket<boolean | null>>;
  claimed: Array<FacetBucket<boolean | null>>;
  source?: {
    categories?: string;
    verifiedClaimed?: string;
    countries?: string;
  };
}

export interface DatasetStatsResponse {
  totalCompanies: number;
  updatedLast24h: number;
  updatedLast7d: number;
  avgTrustScore: number;
  avgStars: number;
  totalReviewsAcrossDataset: number;
  verifiedCount: number;
  claimedCount: number;
  contactCoverage: {
    withEmail: number;
    withPhone: number;
    withWebsite: number;
  };
  datasetFirstSeen: string | null;
  datasetLastUpdated: string | null;
  aggregatesSampledCompanies?: number;
  aggregatesPending?: boolean;
  summaryBuiltAt?: string;
  generatedAt: string;
}

export interface DatasetStatsParams {
  /** Bypass the short-lived analytics cache and recompute the response. */
  refresh?: boolean;
}

export interface TopCompaniesParams {
  categoryId?: string;
  countryCode?: string;
  minReviews?: number;
  limit?: number;
  refresh?: boolean;
}

export interface TopCompaniesResponse {
  count: number;
  results: TrustpilotCompanySnapshot[];
}

export interface RecentlyUpdatedParams {
  /** The MCP currently misspells this as `limi`; the SDK sends the real `limit` parameter. */
  limit?: number;
  sinceMs?: number;
}

export interface RecentlyUpdatedResponse {
  count: number;
  items: TrustpilotCompanySnapshot[];
}

export interface LeadListParams extends CompanyBrowseParams {}

export interface WeakReplyParams extends LeadListParams {
  maxReplyPercentage?: number;
  minAvgDaysToReply?: number;
}

export type LeadListResponse = PaginatedCompanies;

// ---------------------------------------------------------------------------
// Health and shared method controls
// ---------------------------------------------------------------------------

export interface HealthResponse {
  service: string;
  status: string;
  statusCode: number;
  timestamp: string;
  statistics: {
    totalRequests: number;
    successfulRequests: number;
    failedRequests: number;
    successRate: number;
    consecutiveFailures: number;
  };
  diagnostics: {
    lastRequestTime?: string | null;
    lastSuccessTime?: string | null;
    lastFailureTime?: string | null;
    timeSinceLastRequest?: number | null;
    timeSinceLastSuccess?: number | null;
    proxiesInitialized?: boolean;
    inflightCount?: number;
    oldestInflightAgeMs?: number | null;
    oldestInflightMethod?: string | null;
    workerPid?: number;
    [key: string]: unknown;
  };
  recentErrors: unknown[];
  issues: unknown[];
}

/** Convenient alias for documenting the trailing options on every method. */
export type TrustpilotRequestOptions = RequestOverrides;
