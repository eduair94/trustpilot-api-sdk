import { TrustpilotHttpClient } from './core';
import type { TrustpilotClientConfig } from './types/common';
import { CategoriesResource } from './resources/categories';
import { CompaniesResource } from './resources/companies';
import { ConsumersResource } from './resources/consumers';
import { GoogleResource } from './resources/google';
import { HealthResource } from './resources/health';
import { InsightsResource } from './resources/insights';
import { LeadsResource } from './resources/leads';
import { ReviewsResource } from './resources/reviews';

/**
 * Typed client for the CheckLeaked Trustpilot API.
 *
 * Every RapidAPI MCP operation is available through a resource namespace:
 * `client.companies.search(...)`, `client.reviews.list(...)`, and so on.
 */
export class TrustpilotApiClient extends TrustpilotHttpClient {
  readonly categories: CategoriesResource;
  readonly companies: CompaniesResource;
  readonly consumers: ConsumersResource;
  readonly google: GoogleResource;
  readonly health: HealthResource;
  readonly insights: InsightsResource;
  readonly leads: LeadsResource;
  readonly reviews: ReviewsResource;

  constructor(config: TrustpilotClientConfig = {}) {
    super(config);
    this.categories = new CategoriesResource(this);
    this.companies = new CompaniesResource(this);
    this.consumers = new ConsumersResource(this);
    this.google = new GoogleResource(this);
    this.health = new HealthResource(this);
    this.insights = new InsightsResource(this);
    this.leads = new LeadsResource(this);
    this.reviews = new ReviewsResource(this);
  }
}

export function createClient(config: TrustpilotClientConfig = {}): TrustpilotApiClient {
  return new TrustpilotApiClient(config);
}
