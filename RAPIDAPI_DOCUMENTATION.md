# Trustpilot API

Search Trustpilot companies, retrieve company profiles and reviews, explore
categories, discover consumer review history, query a persisted company
dataset, and build sales-lead workflows from one API.

The API supports two complementary data modes:

- **Live Trustpilot routes** for company search, profiles, reviews, categories,
  suggestions, and consumer history.
- **Persisted insight routes** for fast filtering, aggregation, statistics, and
  lead generation across previously collected company snapshots.

## Get API access

1. Open the
   [Trustpilot API page on RapidAPI](https://rapidapi.com/airaudoeduardo/api/trustpilot4).
2. Select **Subscribe to Test**.
3. Choose the plan that fits your expected request volume.
4. Open any endpoint in RapidAPI and copy your application key from the
   generated code snippet.
5. Send that value in the `x-rapidapi-key` header on every request.

Never commit an API key to source control or expose it in browser-side code.
Use an environment variable or a server-side secret manager.

## Base URL and authentication

```text
https://trustpilot4.p.rapidapi.com
```

Every request requires these headers:

| Header            | Value                         |
| ----------------- | ----------------------------- |
| `x-rapidapi-key`  | Your RapidAPI application key |
| `x-rapidapi-host` | `trustpilot4.p.rapidapi.com`  |
| `accept`          | `application/json`            |

## Quick start

### cURL

```bash
curl --request GET \
  --url "https://trustpilot4.p.rapidapi.com/trustpilot/businessunits/search?query=google&page=1&perPage=10&sortBy=trustscore%20desc&country=US" \
  --header "accept: application/json" \
  --header "x-rapidapi-host: trustpilot4.p.rapidapi.com" \
  --header "x-rapidapi-key: YOUR_RAPIDAPI_KEY"
```

### JavaScript

```js
const url = new URL('https://trustpilot4.p.rapidapi.com/trustpilot/businessunits/search');
url.search = new URLSearchParams({
  query: 'google',
  page: '1',
  perPage: '10',
  sortBy: 'trustscore desc',
  country: 'US',
});

const response = await fetch(url, {
  headers: {
    accept: 'application/json',
    'x-rapidapi-host': 'trustpilot4.p.rapidapi.com',
    'x-rapidapi-key': process.env.RAPIDAPI_KEY,
  },
});

if (!response.ok) {
  throw new Error(`Trustpilot API returned HTTP ${response.status}`);
}

const result = await response.json();
console.log(result.data.businessUnits);
```

### Python

```python
import os
import requests

response = requests.get(
    "https://trustpilot4.p.rapidapi.com/trustpilot/businessunits/search",
    headers={
        "accept": "application/json",
        "x-rapidapi-host": "trustpilot4.p.rapidapi.com",
        "x-rapidapi-key": os.environ["RAPIDAPI_KEY"],
    },
    params={
        "query": "google",
        "page": 1,
        "perPage": 10,
        "sortBy": "trustscore desc",
        "country": "US",
    },
    timeout=30,
)
response.raise_for_status()
result = response.json()
print(result["data"]["businessUnits"])
```

## Official SDKs

### npm

```bash
npm install @checkleaked/trustpilot-api
```

```js
import { createClient } from '@checkleaked/trustpilot-api';

const trustpilot = createClient({
  apiKey: process.env.RAPIDAPI_KEY,
});

const result = await trustpilot.companies.search({
  query: 'google',
  page: 1,
  perPage: 10,
  country: 'US',
});
```

Package:
[`@checkleaked/trustpilot-api`](https://www.npmjs.com/package/@checkleaked/trustpilot-api)

### Python / pip

```bash
pip install checkleaked-trustpilot-api
```

```python
from trustpilot_api_sdk import TrustpilotApiClient

trustpilot = TrustpilotApiClient()
result = trustpilot.companies.search(
    "google",
    page=1,
    per_page=10,
    country="US",
)
```

The Python client reads `TRUSTPILOT_API_KEY`,
`TRUSTPILOT_RAPIDAPI_KEY`, or `RAPIDAPI_KEY`.

Package:
[`checkleaked-trustpilot-api`](https://pypi.org/project/checkleaked-trustpilot-api/)

## Response conventions

The API intentionally preserves the source-specific response model. Do not
assume every endpoint uses one shared envelope.

### Live route envelope

Newer live routes generally return:

```json
{
  "data": {},
  "statusCode": 200,
  "endpoint": "/trustpilot/businessunits/search",
  "fromCache": false
}
```

For example, company search returns:

```json
{
  "data": {
    "searchMode": "default",
    "totalHits": 385,
    "totalPages": 77,
    "businessUnits": [
      {
        "businessUnitId": "string",
        "displayName": "Google",
        "identifyingName": "www.google.com",
        "countryCode": "US",
        "score": {
          "trustScore": 1.5,
          "stars": 1
        },
        "numberOfReviews": 12000,
        "websiteUrl": "https://www.google.com",
        "verified": true
      }
    ]
  },
  "statusCode": 200
}
```

### Direct response bodies

These endpoint groups return their native body directly:

- `GET /` returns the company page model with `businessUnit`, `reviews`, and
  `filters`.
- Insight and lead routes return statistics, facet buckets, or pagination
  objects directly.
- `GET /trustpilot/health` returns the health report directly.

## Pagination

Page-based endpoints use one-based pages.

| Parameter | Meaning                                         |
| --------- | ----------------------------------------------- |
| `page`    | Page number, beginning at `1`                   |
| `perPage` | Page size for company search                    |
| `limit`   | Page size for persisted insight and lead routes |

The persisted browse endpoint supports up to 100 records per page. Response
objects may include `page`, `limit`, `total`, and `totalPages`.

## Repeatable query parameters

Filters such as `stars`, `languages`, `topics`, `subcategories`,
`trustScore`, `categoryIn`, and `countryIn` can be repeated:

```text
?stars=1&stars=2&languages=en&languages=es
```

## Endpoints

### Company discovery

### `GET /trustpilot/businessunits/search`

Search Trustpilot business units by keyword.

| Parameter          | Location | Required | Description                                    |
| ------------------ | -------- | -------- | ---------------------------------------------- |
| `query`            | Query    | Yes      | Company name, domain, or keyword               |
| `page`             | Query    | No       | Page number; typical default is `1`            |
| `perPage`          | Query    | No       | Results per page; typical default is `10`      |
| `sortBy`           | Query    | No       | Sort expression, for example `trustscore desc` |
| `country`          | Query    | No       | ISO country code such as `US` or `GB`          |
| `locale`           | Query    | No       | Trustpilot locale such as `en-US` or `de-DE`   |
| `min_rating`       | Query    | No       | Minimum rating                                 |
| `min_review_count` | Query    | No       | Minimum review count                           |

Supported locales:
`da-DK`, `de-AT`, `de-CH`, `de-DE`, `en-AU`, `en-CA`, `en-GB`, `en-IE`,
`en-NZ`, `en-US`, `es-ES`, `fi-FI`, `fr-BE`, `nl-BE`, `fr-FR`, `it-IT`,
`ja-JP`, `nb-NO`, `nl-NL`, `pl-PL`, `pt-BR`, `pt-PT`, and `sv-SE`.

### `GET /trustpilot/company/details`

Return a full company profile with rating, contact details, categories,
activity signals, and optional Google Business enrichment.

| Parameter | Location | Required | Description                                                   |
| --------- | -------- | -------- | ------------------------------------------------------------- |
| `domain`  | Query    | Yes      | Trustpilot identifying domain, such as `www.google.com`       |
| `google`  | Query    | No       | Set `true` to include best-effort Google Business information |

### `GET /trustpilot/suggestions`

Return Trustpilot search autocomplete suggestions.

| Parameter | Location | Required | Description         |
| --------- | -------- | -------- | ------------------- |
| `query`   | Query    | Yes      | Partial search text |
| `locale`  | Query    | No       | Trustpilot locale   |

### `GET /trustpilot/businessunits/semantic-suggestions`

Return curated search suggestions promoted by Trustpilot for a country.

| Parameter     | Location | Required | Description                              |
| ------------- | -------- | -------- | ---------------------------------------- |
| `countryCode` | Query    | Yes      | ISO country code, for example `US`       |
| `query`       | Query    | Yes      | Forward-compatible semantic query text   |
| `raw`         | Query    | No       | Return the less-projected upstream model |

The upstream service currently returns the country-scoped curated list even
when `query` changes. The parameter remains available for forward
compatibility.

### Reviews

### `GET /`

Return a paginated company review page plus business information.

| Parameter   | Location | Required | Description                            |
| ----------- | -------- | -------- | -------------------------------------- |
| `domain`    | Query    | Yes      | Trustpilot identifying domain          |
| `page`      | Query    | Yes      | One-based page number                  |
| `subdomain` | Query    | No       | Country subdomain such as `dk` or `es` |

The response includes the business unit, reviews, filter metadata, pagination,
SEO data, and any available summaries.

### `GET /trustpilot/feedbacks/filtered`

Experimental advanced review filtering.

| Parameter   | Required | Description                                 |
| ----------- | -------- | ------------------------------------------- |
| `domain`    | Yes      | Trustpilot identifying domain               |
| `page`      | No       | One-based page number                       |
| `aspects`   | No       | Repeatable aspect filter                    |
| `date`      | No       | Trustpilot date filter                      |
| `languages` | No       | Repeatable language filter                  |
| `replies`   | No       | Filter by business-reply presence           |
| `search`    | No       | Search review text                          |
| `stars`     | No       | Repeatable star values, such as `1` and `2` |
| `topics`    | No       | Repeatable topic filter                     |
| `verified`  | No       | Filter verified reviews                     |

### `GET /trustpilot/reviews/count`

Count reviews matching the supplied company filters.

Accepts `domain` plus the same `aspects`, `date`, `languages`, `replies`,
`search`, `stars`, `topics`, and `verified` filters as the advanced review
endpoint.

Example response:

```json
{
  "domain": "www.google.com",
  "data": {
    "count": 125
  },
  "statusCode": 200
}
```

### `GET /trustpilot/consumer/{consumerId}/reviews`

Return reviews written by one Trustpilot consumer.

| Parameter    | Location | Required | Description            |
| ------------ | -------- | -------- | ---------------------- |
| `consumerId` | Path     | Yes      | Trustpilot consumer ID |
| `page`       | Query    | No       | One-based page number  |

### `GET /business/reviews`

Return up to five top Google Business reviews for a business query.

| Parameter | Location | Required | Description                   |
| --------- | -------- | -------- | ----------------------------- |
| `q`       | Query    | Yes      | Business name or search query |

### Categories

### `GET /trustpilot/categories/search`

Search Trustpilot category names and slugs.

| Parameter | Location | Required | Description          |
| --------- | -------- | -------- | -------------------- |
| `query`   | Query    | Yes      | Category search term |

### `GET /trustpilot/category/{categoryId}`

Return category details and the default company listing.

| Parameter    | Location | Required | Description                                                                |
| ------------ | -------- | -------- | -------------------------------------------------------------------------- |
| `categoryId` | Path     | Yes      | Category slug, such as `electronics_technology`                            |
| `page`       | Query    | No       | One-based page number                                                      |
| `country`    | Query    | No       | ISO country code                                                           |
| `claimed`    | Query    | No       | Filter claimed/unclaimed companies                                         |
| `sort`       | Query    | No       | `recommended`, `latest_review`, `latest`, `trustscore`, or `reviews_count` |
| `trustScore` | Query    | No       | Repeatable TrustScore filter                                               |

### `GET /trustpilot/category/{categoryId}/companies`

Return a filtered company listing inside a category.

Accepts `categoryId`, `page`, `country`, `claimed`, `sort`, and `trustScore`,
plus:

| Parameter       | Required | Description                    |
| --------------- | -------- | ------------------------------ |
| `subcategories` | No       | Repeatable child-category slug |
| `location`      | No       | Location text                  |
| `variant`       | No       | Upstream category-page variant |

### `GET /trustpilot/category/{categoryId}/recent`

Return recently reviewed companies in a category. The route forces the
upstream `latest_review` sort.

It accepts the same filters as the category-company listing.

### `GET /trustpilot/category/{categoryId}/newest`

Return the newest companies in a category. The route forces the upstream
`latest` sort.

It accepts the same filters as the category-company listing.

### `GET /trustpilot/categories/all`

Return the complete category tree, including top-level categories,
subcategories, locale links, and slug indexes.

| Parameter      | Required | Description                                                  |
| -------------- | -------- | ------------------------------------------------------------ |
| `forceRefresh` | No       | Bypass the persisted category cache                          |
| `raw`          | No       | Return the upstream page model instead of the projected view |

The projected response includes `totalCategories`, `totalSubcategories`,
`categories`, `locales`, `bySlug`, `subBySlug`, and `pageUrl`.

### Persisted company insights

Insight routes query a persisted company dataset. They are suited to discovery,
dashboards, analytics, and workflows that do not require a fresh live scrape
for every request.

### Insight filters

The company browse and facet routes support:

| Group     | Parameters                                                                           |
| --------- | ------------------------------------------------------------------------------------ |
| Text      | `q`                                                                                  |
| Taxonomy  | `category`, `primaryCategory`                                                        |
| Geography | `country`                                                                            |
| Rating    | `minTrustScore`, `maxTrustScore`, `minReviews`, `maxReviews`, `minStars`, `maxStars` |
| Status    | `verified`, `claimed`                                                                |
| Contact   | `hasEmail`, `hasPhone`, `hasWebsite`, `hasSocial`, `hasAddress`                      |
| Metadata  | `language`, `tag`, `socialPlatform`                                                  |
| Time      | `updatedSince`, `firstSeenSince`                                                     |
| Cache     | `refresh`                                                                            |

The browse route additionally accepts `page`, `limit`, `sortBy`, `order`, and
`fields`. The facet route applies only filters and `refresh`.

### Extended lead filters

Lead routes support every filter above plus:

| Group           | Parameters                                                                           |
| --------------- | ------------------------------------------------------------------------------------ |
| Taxonomy        | `categoryIn`, `excludeCategory`                                                      |
| Geography       | `countryIn`, `city`, `minLat`, `maxLat`, `minLng`, `maxLng`                          |
| Rating/activity | `minReviews12mo`, `isUsingPaidFeatures`, `isAskingForReviews`, `verifiedByGoogle`    |
| Contact quality | `validEmailOnly`, `validPhoneOnly`, `noEmail`, `noWebsite`, `noSocial`               |
| Reply behavior  | `minReplyPercentage`, `maxReplyPercentage`, `minAvgDaysToReply`, `maxAvgDaysToReply` |
| Time            | `notSeenSince`, `createdSince`                                                       |

Lead pagination and sorting use `page`, `limit`, `sortBy`, and `order`.

### `GET /trustpilot/insights/companies`

Browse and search persisted company snapshots with the insight filter grammar.

Typical response:

```json
{
  "items": [],
  "page": 1,
  "limit": 20,
  "total": 0,
  "totalPages": 0,
  "sort": {
    "field": "trustScore",
    "order": "desc"
  },
  "appliedFilter": {}
}
```

### `GET /trustpilot/insights/companies/facets`

Return aggregated country, category, verified, and claimed buckets matching
the same filters as the browse endpoint.

This is useful for building facet bars or answering questions such as “how
many UK companies in this category have an email address?”

### `GET /trustpilot/insights/stats`

Return a dataset-wide coverage and freshness snapshot.

Pass `refresh=true` to bypass the short-lived analytics cache. The response
includes total companies, records updated in the last 24 hours
and seven days, average TrustScore/stars, total reviews, verified and claimed
counts, contact coverage, and dataset timestamps.

### `GET /trustpilot/insights/companies/top`

Return the highest-ranked persisted companies.

| Parameter     | Required | Description                 |
| ------------- | -------- | --------------------------- |
| `categoryId`  | No       | Category slug               |
| `countryCode` | No       | ISO country code            |
| `minReviews`  | No       | Minimum total reviews       |
| `limit`       | No       | Maximum results             |
| `refresh`     | No       | Request a refreshed ranking |

### `GET /trustpilot/insights/companies/recent`

Return the most recently updated company snapshots.

| Parameter | Required | Description                              |
| --------- | -------- | ---------------------------------------- |
| `limit`   | No       | Maximum results; typical default is `50` |
| `sinceMs` | No       | Optional lookback window in milliseconds |

Use `limit`, not `limi`. Some older generated marketplace metadata contained
that typo, but the live route reads `limit`.

### Lead generation

Lead routes use the extended lead filters above.

### `GET /trustpilot/data/leads`

Return a generic filterable lead list.

Common examples:

```text
?country=US&hasEmail=true&minTrustScore=3.5&limit=50
```

### `GET /trustpilot/data/leads/unclaimed`

Return unclaimed companies. By default, this route prioritizes records with an
email address, making it useful for business-management and reputation-product
outreach.

All extended lead filters are accepted.

### `GET /trustpilot/data/leads/weak-reply`

Return companies with weak or slow business-reply behavior.

All extended lead filters are accepted. The most relevant parameters are:

| Parameter            | Required | Description                       |
| -------------------- | -------- | --------------------------------- |
| `maxReplyPercentage` | No       | Maximum business reply percentage |
| `minAvgDaysToReply`  | No       | Minimum average days to reply     |

Defaults are `maxReplyPercentage=30`, `minAvgDaysToReply=3`, and
`minReviews=20`.

### Operations

### `GET /trustpilot/health`

Return current service health and diagnostics.

The response includes:

- `service`, `status`, `statusCode`, and `timestamp`
- request success/failure statistics
- last request/success/failure timestamps
- in-flight request diagnostics
- recent errors and detected issues

## Errors

Non-successful requests use standard HTTP status codes. Error bodies may
contain `message`, `error`, `code`, or upstream diagnostic fields.

| Status    | Meaning                                          | Recommended action                          |
| --------- | ------------------------------------------------ | ------------------------------------------- |
| `400`     | Invalid or missing parameter                     | Validate path/query values                  |
| `401`     | Missing or invalid RapidAPI key                  | Check `x-rapidapi-key`                      |
| `403`     | Subscription or plan does not permit the request | Verify the active RapidAPI subscription     |
| `404`     | Resource was not found                           | Check domain, consumer ID, or category slug |
| `429`     | Rate limit exceeded                              | Honor `Retry-After` and retry with backoff  |
| `500–599` | Temporary service/upstream failure               | Retry with exponential backoff              |

Example error handling:

```js
if (!response.ok) {
  const body = await response.json().catch(() => null);
  if (response.status === 429) {
    const retryAfter = response.headers.get('retry-after');
    console.error('Rate limited; retry after', retryAfter);
  }
  throw new Error(body?.message ?? body?.error ?? `HTTP ${response.status}`);
}
```

## Retry guidance

- Retry HTTP `429` and `5xx` responses.
- Retry network errors and timeouts.
- Use exponential backoff with jitter.
- Honor the `Retry-After` response header when present.
- Do not retry permanent `400`, `401`, `403`, or `404` responses without
  changing the request or credentials.

The official npm and Python SDKs implement this behavior.

## Data freshness

- Company search, profiles, review pages, category pages, suggestions, and
  consumer history are live-scraping routes.
- Insight and lead routes read persisted snapshots.
- Persisted responses may expose timestamps such as `firstSeenAt`,
  `lastSeenAt`, or `generatedAt`.
- `GET /trustpilot/insights/stats` provides the current dataset freshness
  summary.

## Responsible use

Use the API in compliance with applicable law, RapidAPI terms, and the terms
of the source websites. Do not use review or consumer data for harassment,
discrimination, spam, or unlawful profiling.

## Links and support

- [Subscribe on RapidAPI](https://rapidapi.com/airaudoeduardo/api/trustpilot4)
- [npm SDK](https://www.npmjs.com/package/@checkleaked/trustpilot-api)
- [Python SDK on PyPI](https://pypi.org/project/checkleaked-trustpilot-api/)
- [npm SDK source](https://github.com/eduair94/trustpilot-api-sdk)
- [Python SDK source](https://github.com/eduair94/checkleaked-trustpilot-api-python)

For SDK issues, open an issue in the corresponding GitHub repository. For API
subscription or marketplace access problems, use the discussion/support
channel on the RapidAPI product page.
