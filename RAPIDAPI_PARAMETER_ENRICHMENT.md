# RapidAPI query-parameter enrichment

Use this alongside the importable `openapi.json` when editing [Trustpilot on RapidAPI](https://rapidapi.com/airaudoeduardo/api/trustpilot4).

This file lists parameters that are missing from the current RapidAPI MCP catalogue. The OpenAPI file also enriches every existing parameter with a type, description, example, limits, and defaults where applicable.

> Arrays use OpenAPI `style: form` and `explode: true`, so clients can send repeated query parameters. The API also accepts comma-separated values where noted.

## GET `/trustpilot/category/{categoryId}/recent`

| Parameter       | Type            | Required | Default | Example                          | Description                                                                                       |
| --------------- | --------------- | -------- | ------- | -------------------------------- | ------------------------------------------------------------------------------------------------- |
| `page`          | `integer`       | No       | `1`     | `1`                              | One-based result page.                                                                            |
| `country`       | `string`        | No       | —       | `US`                             | Two-letter ISO 3166-1 country code.                                                               |
| `claimed`       | `boolean`       | No       | —       | `true`                           | Filter by whether the business has claimed its Trustpilot profile.                                |
| `sort`          | `string`        | No       | —       | `trustscore`                     | Category listing order. The recent and newest shortcuts force their corresponding upstream order. |
| `trustScore`    | `array<number>` | No       | —       | `4, 5`                           | Trust score buckets to include. Send repeated parameters or a comma-separated value.              |
| `subcategories` | `array<string>` | No       | —       | `software-company, web-designer` | Subcategory slugs. Send repeated parameters or a comma-separated value.                           |
| `location`      | `string`        | No       | —       | `New York`                       | Location text used by the category listing.                                                       |
| `variant`       | `string`        | No       | —       | `default`                        | Trustpilot category page variant.                                                                 |

## GET `/trustpilot/category/{categoryId}/newest`

| Parameter       | Type            | Required | Default | Example                          | Description                                                                                       |
| --------------- | --------------- | -------- | ------- | -------------------------------- | ------------------------------------------------------------------------------------------------- |
| `page`          | `integer`       | No       | `1`     | `1`                              | One-based result page.                                                                            |
| `country`       | `string`        | No       | —       | `US`                             | Two-letter ISO 3166-1 country code.                                                               |
| `claimed`       | `boolean`       | No       | —       | `true`                           | Filter by whether the business has claimed its Trustpilot profile.                                |
| `sort`          | `string`        | No       | —       | `trustscore`                     | Category listing order. The recent and newest shortcuts force their corresponding upstream order. |
| `trustScore`    | `array<number>` | No       | —       | `4, 5`                           | Trust score buckets to include. Send repeated parameters or a comma-separated value.              |
| `subcategories` | `array<string>` | No       | —       | `software-company, web-designer` | Subcategory slugs. Send repeated parameters or a comma-separated value.                           |
| `location`      | `string`        | No       | —       | `New York`                       | Location text used by the category listing.                                                       |
| `variant`       | `string`        | No       | —       | `default`                        | Trustpilot category page variant.                                                                 |

## GET `/trustpilot/category/{categoryId}`

| Parameter       | Type            | Required | Default | Example                          | Description                                                             |
| --------------- | --------------- | -------- | ------- | -------------------------------- | ----------------------------------------------------------------------- |
| `subcategories` | `array<string>` | No       | —       | `software-company, web-designer` | Subcategory slugs. Send repeated parameters or a comma-separated value. |
| `location`      | `string`        | No       | —       | `New York`                       | Location text used by the category listing.                             |
| `variant`       | `string`        | No       | —       | `default`                        | Trustpilot category page variant.                                       |

## GET `/trustpilot/insights/companies/top`

| Parameter     | Type      | Required | Default | Example    | Description                                                                    |
| ------------- | --------- | -------- | ------- | ---------- | ------------------------------------------------------------------------------ |
| `categoryId`  | `string`  | No       | —       | `internet` | Trustpilot category slug.                                                      |
| `countryCode` | `string`  | No       | —       | `US`       | Two-letter ISO 3166-1 country code.                                            |
| `minReviews`  | `integer` | No       | —       | `20`       | Minimum total number of reviews.                                               |
| `limit`       | `integer` | No       | `20`    | `20`       | Maximum number of ranked companies returned.                                   |
| `refresh`     | `boolean` | No       | `false` | `true`     | Bypass the short-lived server-side analytics cache and recompute the response. |

## GET `/trustpilot/insights/companies/facets`

| Parameter         | Type      | Required | Default | Example            | Description                                                                    |
| ----------------- | --------- | -------- | ------- | ------------------ | ------------------------------------------------------------------------------ |
| `primaryCategory` | `string`  | No       | —       | `software-company` | Match the company primary-category slug.                                       |
| `socialPlatform`  | `string`  | No       | —       | `linkedin`         | Require a social profile on this platform.                                     |
| `refresh`         | `boolean` | No       | `false` | `true`             | Bypass the short-lived server-side analytics cache and recompute the response. |

## GET `/trustpilot/insights/stats`

| Parameter | Type      | Required | Default | Example | Description                                                                    |
| --------- | --------- | -------- | ------- | ------- | ------------------------------------------------------------------------------ |
| `refresh` | `boolean` | No       | `false` | `true`  | Bypass the short-lived server-side analytics cache and recompute the response. |

## GET `/trustpilot/categories/all`

| Parameter      | Type      | Required | Default | Example | Description                                                          |
| -------------- | --------- | -------- | ------- | ------- | -------------------------------------------------------------------- |
| `forceRefresh` | `boolean` | No       | `false` | `true`  | Bypass the stored category catalogue and refresh it from Trustpilot. |
| `raw`          | `boolean` | No       | `false` | `true`  | Return the upstream payload instead of the curated response view.    |

## GET `/trustpilot/data/leads/weak-reply`

| Parameter             | Type            | Required | Default | Example                          | Description                                                                             |
| --------------------- | --------------- | -------- | ------- | -------------------------------- | --------------------------------------------------------------------------------------- |
| `q`                   | `string`        | No       | —       | `software`                       | Free-text search across company name, domain, website, description, and contact fields. |
| `category`            | `string`        | No       | —       | `software-company`               | Match a category slug in the company category list.                                     |
| `categoryIn`          | `array<string>` | No       | —       | `software-company, web-designer` | Match any category in this list.                                                        |
| `primaryCategory`     | `string`        | No       | —       | `software-company`               | Match the company primary-category slug.                                                |
| `excludeCategory`     | `array<string>` | No       | —       | `adult-entertainment`            | Exclude companies whose primary category is in this list.                               |
| `country`             | `string`        | No       | —       | `US`                             | Two-letter ISO 3166-1 country code.                                                     |
| `countryIn`           | `array<string>` | No       | —       | `US, CA`                         | Match any two-letter country code in this list.                                         |
| `city`                | `string`        | No       | —       | `New York`                       | Case-insensitive exact city match.                                                      |
| `minTrustScore`       | `number`        | No       | —       | `3.5`                            | Minimum TrustScore.                                                                     |
| `maxTrustScore`       | `number`        | No       | —       | `5`                              | Maximum TrustScore.                                                                     |
| `minReviews`          | `integer`       | No       | `20`    | `20`                             | Minimum total reviews. This endpoint defaults to 20.                                    |
| `maxReviews`          | `integer`       | No       | —       | `5000`                           | Maximum total number of reviews.                                                        |
| `minStars`            | `number`        | No       | —       | `3`                              | Minimum star rating.                                                                    |
| `maxStars`            | `number`        | No       | —       | `5`                              | Maximum star rating.                                                                    |
| `minReviews12mo`      | `integer`       | No       | —       | `10`                             | Minimum reviews received during the last 12 months.                                     |
| `verified`            | `boolean`       | No       | —       | `true`                           | Filter by Trustpilot verification status.                                               |
| `claimed`             | `boolean`       | No       | —       | `true`                           | Filter by whether the business has claimed its Trustpilot profile.                      |
| `isUsingPaidFeatures` | `boolean`       | No       | —       | `true`                           | Filter by use of paid Trustpilot features.                                              |
| `isAskingForReviews`  | `boolean`       | No       | —       | `true`                           | Filter by whether the company asks customers for reviews.                               |
| `verifiedByGoogle`    | `boolean`       | No       | —       | `true`                           | Filter by Google business verification status.                                          |
| `hasEmail`            | `boolean`       | No       | —       | `true`                           | Require a non-empty contact email.                                                      |
| `hasPhone`            | `boolean`       | No       | —       | `true`                           | Require a non-empty contact phone number.                                               |
| `hasWebsite`          | `boolean`       | No       | —       | `true`                           | Require a non-empty website URL.                                                        |
| `hasSocial`           | `boolean`       | No       | —       | `true`                           | Require at least one social profile.                                                    |
| `hasAddress`          | `boolean`       | No       | —       | `true`                           | Require a non-empty business address.                                                   |
| `validEmailOnly`      | `boolean`       | No       | —       | `true`                           | Require an email-shaped value and exclude contact-page URLs.                            |
| `validPhoneOnly`      | `boolean`       | No       | —       | `true`                           | Require a phone value containing at least seven digits.                                 |
| `noEmail`             | `boolean`       | No       | —       | `true`                           | Require the contact email to be empty or missing.                                       |
| `noWebsite`           | `boolean`       | No       | —       | `true`                           | Require the website URL to be empty or missing.                                         |
| `noSocial`            | `boolean`       | No       | —       | `true`                           | Require the company to have no social profiles.                                         |
| `minReplyPercentage`  | `number`        | No       | —       | `25`                             | Minimum percentage of negative reviews answered by the company.                         |
| `minAvgDaysToReply`   | `number`        | No       | `3`     | `3`                              | Also match companies taking at least this many days to reply on average.                |
| `maxAvgDaysToReply`   | `number`        | No       | —       | `14`                             | Maximum average number of days the company takes to reply.                              |
| `language`            | `string`        | No       | —       | `en`                             | Match a language code recorded for the company.                                         |
| `tag`                 | `string`        | No       | —       | `saas`                           | Match a company tag.                                                                    |
| `socialPlatform`      | `string`        | No       | —       | `linkedin`                       | Require a social profile on this platform.                                              |
| `updatedSince`        | `string`        | No       | —       | `2026-01-01T00:00:00Z`           | Only include companies last seen on or after this timestamp.                            |
| `firstSeenSince`      | `string`        | No       | —       | `2025-01-01T00:00:00Z`           | Only include companies first seen on or after this timestamp.                           |
| `notSeenSince`        | `string`        | No       | —       | `2025-12-31T23:59:59Z`           | Only include companies last seen on or before this timestamp.                           |
| `createdSince`        | `string`        | No       | —       | `2025-01-01T00:00:00Z`           | Only include companies created on or after this timestamp.                              |
| `minLat`              | `number`        | No       | —       | `40.4`                           | Minimum latitude for a geographic bounding box.                                         |
| `maxLat`              | `number`        | No       | —       | `41`                             | Maximum latitude for a geographic bounding box.                                         |
| `minLng`              | `number`        | No       | —       | `-74.3`                          | Minimum longitude for a geographic bounding box.                                        |
| `maxLng`              | `number`        | No       | —       | `-73.6`                          | Maximum longitude for a geographic bounding box.                                        |
| `page`                | `integer`       | No       | `1`     | `1`                              | One-based result page.                                                                  |
| `limit`               | `integer`       | No       | `20`    | `20`                             | Maximum number of records returned per page.                                            |
| `sortBy`              | `string`        | No       | —       | `trustScore`                     | Company field used to order the lead list.                                              |
| `order`               | `string`        | No       | `desc`  | `desc`                           | Sort direction.                                                                         |

## GET `/trustpilot/data/leads`

| Parameter             | Type            | Required | Default | Example                          | Description                                                                             |
| --------------------- | --------------- | -------- | ------- | -------------------------------- | --------------------------------------------------------------------------------------- |
| `q`                   | `string`        | No       | —       | `software`                       | Free-text search across company name, domain, website, description, and contact fields. |
| `categoryIn`          | `array<string>` | No       | —       | `software-company, web-designer` | Match any category in this list.                                                        |
| `primaryCategory`     | `string`        | No       | —       | `software-company`               | Match the company primary-category slug.                                                |
| `excludeCategory`     | `array<string>` | No       | —       | `adult-entertainment`            | Exclude companies whose primary category is in this list.                               |
| `countryIn`           | `array<string>` | No       | —       | `US, CA`                         | Match any two-letter country code in this list.                                         |
| `city`                | `string`        | No       | —       | `New York`                       | Case-insensitive exact city match.                                                      |
| `maxTrustScore`       | `number`        | No       | —       | `5`                              | Maximum TrustScore.                                                                     |
| `minReviews`          | `integer`       | No       | —       | `20`                             | Minimum total number of reviews.                                                        |
| `maxReviews`          | `integer`       | No       | —       | `5000`                           | Maximum total number of reviews.                                                        |
| `minStars`            | `number`        | No       | —       | `3`                              | Minimum star rating.                                                                    |
| `maxStars`            | `number`        | No       | —       | `5`                              | Maximum star rating.                                                                    |
| `minReviews12mo`      | `integer`       | No       | —       | `10`                             | Minimum reviews received during the last 12 months.                                     |
| `verified`            | `boolean`       | No       | —       | `true`                           | Filter by Trustpilot verification status.                                               |
| `claimed`             | `boolean`       | No       | —       | `true`                           | Filter by whether the business has claimed its Trustpilot profile.                      |
| `isUsingPaidFeatures` | `boolean`       | No       | —       | `true`                           | Filter by use of paid Trustpilot features.                                              |
| `isAskingForReviews`  | `boolean`       | No       | —       | `true`                           | Filter by whether the company asks customers for reviews.                               |
| `verifiedByGoogle`    | `boolean`       | No       | —       | `true`                           | Filter by Google business verification status.                                          |
| `hasPhone`            | `boolean`       | No       | —       | `true`                           | Require a non-empty contact phone number.                                               |
| `hasWebsite`          | `boolean`       | No       | —       | `true`                           | Require a non-empty website URL.                                                        |
| `hasSocial`           | `boolean`       | No       | —       | `true`                           | Require at least one social profile.                                                    |
| `hasAddress`          | `boolean`       | No       | —       | `true`                           | Require a non-empty business address.                                                   |
| `validEmailOnly`      | `boolean`       | No       | —       | `true`                           | Require an email-shaped value and exclude contact-page URLs.                            |
| `validPhoneOnly`      | `boolean`       | No       | —       | `true`                           | Require a phone value containing at least seven digits.                                 |
| `noEmail`             | `boolean`       | No       | —       | `true`                           | Require the contact email to be empty or missing.                                       |
| `noWebsite`           | `boolean`       | No       | —       | `true`                           | Require the website URL to be empty or missing.                                         |
| `noSocial`            | `boolean`       | No       | —       | `true`                           | Require the company to have no social profiles.                                         |
| `minReplyPercentage`  | `number`        | No       | —       | `25`                             | Minimum percentage of negative reviews answered by the company.                         |
| `maxReplyPercentage`  | `number`        | No       | —       | `30`                             | Maximum percentage of negative reviews answered by the company.                         |
| `minAvgDaysToReply`   | `number`        | No       | —       | `3`                              | Minimum average number of days the company takes to reply.                              |
| `maxAvgDaysToReply`   | `number`        | No       | —       | `14`                             | Maximum average number of days the company takes to reply.                              |
| `language`            | `string`        | No       | —       | `en`                             | Match a language code recorded for the company.                                         |
| `tag`                 | `string`        | No       | —       | `saas`                           | Match a company tag.                                                                    |
| `socialPlatform`      | `string`        | No       | —       | `linkedin`                       | Require a social profile on this platform.                                              |
| `updatedSince`        | `string`        | No       | —       | `2026-01-01T00:00:00Z`           | Only include companies last seen on or after this timestamp.                            |
| `firstSeenSince`      | `string`        | No       | —       | `2025-01-01T00:00:00Z`           | Only include companies first seen on or after this timestamp.                           |
| `notSeenSince`        | `string`        | No       | —       | `2025-12-31T23:59:59Z`           | Only include companies last seen on or before this timestamp.                           |
| `createdSince`        | `string`        | No       | —       | `2025-01-01T00:00:00Z`           | Only include companies created on or after this timestamp.                              |
| `minLat`              | `number`        | No       | —       | `40.4`                           | Minimum latitude for a geographic bounding box.                                         |
| `maxLat`              | `number`        | No       | —       | `41`                             | Maximum latitude for a geographic bounding box.                                         |
| `minLng`              | `number`        | No       | —       | `-74.3`                          | Minimum longitude for a geographic bounding box.                                        |
| `maxLng`              | `number`        | No       | —       | `-73.6`                          | Maximum longitude for a geographic bounding box.                                        |
| `page`                | `integer`       | No       | `1`     | `1`                              | One-based result page.                                                                  |
| `sortBy`              | `string`        | No       | —       | `trustScore`                     | Company field used to order the lead list.                                              |
| `order`               | `string`        | No       | `desc`  | `desc`                           | Sort direction.                                                                         |

## GET `/trustpilot/insights/companies/recent`

| Parameter | Type      | Required | Default | Example | Description                                            |
| --------- | --------- | -------- | ------- | ------- | ------------------------------------------------------ |
| `limit`   | `integer` | No       | `50`    | `50`    | Maximum number of recently updated companies returned. |

## GET `/trustpilot/insights/companies`

| Parameter         | Type      | Required | Default      | Example                | Description                                                                    |
| ----------------- | --------- | -------- | ------------ | ---------------------- | ------------------------------------------------------------------------------ |
| `primaryCategory` | `string`  | No       | —            | `software-company`     | Match the company primary-category slug.                                       |
| `firstSeenSince`  | `string`  | No       | —            | `2025-01-01T00:00:00Z` | Only include companies first seen on or after this timestamp.                  |
| `limit`           | `integer` | No       | `20`         | `20`                   | Maximum number of records returned per page.                                   |
| `sortBy`          | `string`  | No       | `lastSeenAt` | `lastSeenAt`           | Company field used to order the result page.                                   |
| `refresh`         | `boolean` | No       | `false`      | `true`                 | Bypass the short-lived server-side analytics cache and recompute the response. |

## GET `/trustpilot/data/leads/unclaimed`

| Parameter             | Type            | Required | Default | Example                          | Description                                                                             |
| --------------------- | --------------- | -------- | ------- | -------------------------------- | --------------------------------------------------------------------------------------- |
| `q`                   | `string`        | No       | —       | `software`                       | Free-text search across company name, domain, website, description, and contact fields. |
| `category`            | `string`        | No       | —       | `software-company`               | Match a category slug in the company category list.                                     |
| `categoryIn`          | `array<string>` | No       | —       | `software-company, web-designer` | Match any category in this list.                                                        |
| `primaryCategory`     | `string`        | No       | —       | `software-company`               | Match the company primary-category slug.                                                |
| `excludeCategory`     | `array<string>` | No       | —       | `adult-entertainment`            | Exclude companies whose primary category is in this list.                               |
| `country`             | `string`        | No       | —       | `US`                             | Two-letter ISO 3166-1 country code.                                                     |
| `countryIn`           | `array<string>` | No       | —       | `US, CA`                         | Match any two-letter country code in this list.                                         |
| `city`                | `string`        | No       | —       | `New York`                       | Case-insensitive exact city match.                                                      |
| `minTrustScore`       | `number`        | No       | —       | `3.5`                            | Minimum TrustScore.                                                                     |
| `maxTrustScore`       | `number`        | No       | —       | `5`                              | Maximum TrustScore.                                                                     |
| `minReviews`          | `integer`       | No       | —       | `20`                             | Minimum total number of reviews.                                                        |
| `maxReviews`          | `integer`       | No       | —       | `5000`                           | Maximum total number of reviews.                                                        |
| `minStars`            | `number`        | No       | —       | `3`                              | Minimum star rating.                                                                    |
| `maxStars`            | `number`        | No       | —       | `5`                              | Maximum star rating.                                                                    |
| `minReviews12mo`      | `integer`       | No       | —       | `10`                             | Minimum reviews received during the last 12 months.                                     |
| `verified`            | `boolean`       | No       | —       | `true`                           | Filter by Trustpilot verification status.                                               |
| `claimed`             | `boolean`       | No       | `false` | `false`                          | Override the endpoint preset. The endpoint defaults to unclaimed companies.             |
| `isUsingPaidFeatures` | `boolean`       | No       | —       | `true`                           | Filter by use of paid Trustpilot features.                                              |
| `isAskingForReviews`  | `boolean`       | No       | —       | `true`                           | Filter by whether the company asks customers for reviews.                               |
| `verifiedByGoogle`    | `boolean`       | No       | —       | `true`                           | Filter by Google business verification status.                                          |
| `hasEmail`            | `boolean`       | No       | `true`  | `true`                           | Require a non-empty contact email. Enabled by default on this endpoint.                 |
| `hasPhone`            | `boolean`       | No       | —       | `true`                           | Require a non-empty contact phone number.                                               |
| `hasWebsite`          | `boolean`       | No       | —       | `true`                           | Require a non-empty website URL.                                                        |
| `hasSocial`           | `boolean`       | No       | —       | `true`                           | Require at least one social profile.                                                    |
| `hasAddress`          | `boolean`       | No       | —       | `true`                           | Require a non-empty business address.                                                   |
| `validEmailOnly`      | `boolean`       | No       | —       | `true`                           | Require an email-shaped value and exclude contact-page URLs.                            |
| `validPhoneOnly`      | `boolean`       | No       | —       | `true`                           | Require a phone value containing at least seven digits.                                 |
| `noEmail`             | `boolean`       | No       | —       | `true`                           | Require the contact email to be empty or missing.                                       |
| `noWebsite`           | `boolean`       | No       | —       | `true`                           | Require the website URL to be empty or missing.                                         |
| `noSocial`            | `boolean`       | No       | —       | `true`                           | Require the company to have no social profiles.                                         |
| `minReplyPercentage`  | `number`        | No       | —       | `25`                             | Minimum percentage of negative reviews answered by the company.                         |
| `maxReplyPercentage`  | `number`        | No       | —       | `30`                             | Maximum percentage of negative reviews answered by the company.                         |
| `minAvgDaysToReply`   | `number`        | No       | —       | `3`                              | Minimum average number of days the company takes to reply.                              |
| `maxAvgDaysToReply`   | `number`        | No       | —       | `14`                             | Maximum average number of days the company takes to reply.                              |
| `language`            | `string`        | No       | —       | `en`                             | Match a language code recorded for the company.                                         |
| `tag`                 | `string`        | No       | —       | `saas`                           | Match a company tag.                                                                    |
| `socialPlatform`      | `string`        | No       | —       | `linkedin`                       | Require a social profile on this platform.                                              |
| `updatedSince`        | `string`        | No       | —       | `2026-01-01T00:00:00Z`           | Only include companies last seen on or after this timestamp.                            |
| `firstSeenSince`      | `string`        | No       | —       | `2025-01-01T00:00:00Z`           | Only include companies first seen on or after this timestamp.                           |
| `notSeenSince`        | `string`        | No       | —       | `2025-12-31T23:59:59Z`           | Only include companies last seen on or before this timestamp.                           |
| `createdSince`        | `string`        | No       | —       | `2025-01-01T00:00:00Z`           | Only include companies created on or after this timestamp.                              |
| `minLat`              | `number`        | No       | —       | `40.4`                           | Minimum latitude for a geographic bounding box.                                         |
| `maxLat`              | `number`        | No       | —       | `41`                             | Maximum latitude for a geographic bounding box.                                         |
| `minLng`              | `number`        | No       | —       | `-74.3`                          | Minimum longitude for a geographic bounding box.                                        |
| `maxLng`              | `number`        | No       | —       | `-73.6`                          | Maximum longitude for a geographic bounding box.                                        |
| `page`                | `integer`       | No       | `1`     | `1`                              | One-based result page.                                                                  |
| `limit`               | `integer`       | No       | `20`    | `20`                             | Maximum number of records returned per page.                                            |
| `sortBy`              | `string`        | No       | —       | `trustScore`                     | Company field used to order the lead list.                                              |
| `order`               | `string`        | No       | `desc`  | `desc`                           | Sort direction.                                                                         |
