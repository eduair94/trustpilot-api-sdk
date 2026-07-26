export const RAPIDAPI_URL = 'https://rapidapi.com/airaudoeduardo/api/trustpilot4';

const query = (name, description, schema = { type: 'string' }, example) => ({
  name,
  in: 'query',
  required: false,
  description,
  schema,
  ...(example === undefined ? {} : { example }),
  ...(schema.type === 'array' ? { style: 'form', explode: true } : {}),
});

const path = (name, description, example) => ({
  name,
  in: 'path',
  required: true,
  description,
  schema: { type: 'string', minLength: 1 },
  example,
});

const integer = (name, description, example, options = {}) =>
  query(
    name,
    description,
    {
      type: 'integer',
      ...(options.minimum === undefined ? {} : { minimum: options.minimum }),
      ...(options.maximum === undefined ? {} : { maximum: options.maximum }),
      ...(options.default === undefined ? {} : { default: options.default }),
    },
    example,
  );

const number = (name, description, example, options = {}) =>
  query(
    name,
    description,
    {
      type: 'number',
      ...(options.minimum === undefined ? {} : { minimum: options.minimum }),
      ...(options.maximum === undefined ? {} : { maximum: options.maximum }),
      ...(options.default === undefined ? {} : { default: options.default }),
    },
    example,
  );

const boolean = (name, description, example = true, defaultValue) =>
  query(
    name,
    description,
    {
      type: 'boolean',
      ...(defaultValue === undefined ? {} : { default: defaultValue }),
    },
    example,
  );

const stringArray = (name, description, example) =>
  query(name, description, { type: 'array', items: { type: 'string' } }, example);

const numberArray = (name, description, example, options = {}) =>
  query(
    name,
    description,
    {
      type: 'array',
      items: {
        type: 'number',
        ...(options.minimum === undefined ? {} : { minimum: options.minimum }),
        ...(options.maximum === undefined ? {} : { maximum: options.maximum }),
      },
    },
    example,
  );

const enumString = (name, description, values, example, defaultValue) =>
  query(
    name,
    description,
    {
      type: 'string',
      enum: values,
      ...(defaultValue === undefined ? {} : { default: defaultValue }),
    },
    example,
  );

const dateTime = (name, description, example) =>
  query(name, description, { type: 'string', format: 'date-time' }, example);

const PARAMETER_CATALOGUE = new Map(
  [
    path('categoryId', 'Trustpilot category slug.', 'internet'),
    path('consumerId', 'Trustpilot consumer identifier.', '64f1234567890abcdef12345'),

    query('query', 'Search text.', { type: 'string', minLength: 1 }, 'google'),
    query(
      'q',
      'Free-text search across company name, domain, website, description, and contact fields.',
      { type: 'string' },
      'software',
    ),
    query('domain', 'Company domain without a URL path.', { type: 'string', minLength: 1 }, 'www.google.com'),
    integer('page', 'One-based result page.', 1, { minimum: 1, default: 1 }),
    integer('perPage', 'Number of results returned per page.', 10, {
      minimum: 1,
      maximum: 100,
      default: 10,
    }),
    query('sortBy', 'Field or expression used to order results.', { type: 'string' }, 'trustscore desc'),
    query('country', 'Two-letter ISO 3166-1 country code.', { type: 'string', minLength: 2, maxLength: 2 }, 'US'),
    query('countryCode', 'Two-letter ISO 3166-1 country code.', { type: 'string', minLength: 2, maxLength: 2 }, 'US'),
    query('locale', 'Trustpilot locale code.', { type: 'string' }, 'en-US'),
    number('min_rating', 'Minimum star rating included in company search.', 4, {
      minimum: 1,
      maximum: 5,
    }),
    integer('min_review_count', 'Minimum total review count included in company search.', 100, {
      minimum: 0,
    }),
    boolean('google', 'Include best-effort Google Business enrichment in the company response.', true, false),
    query('subdomain', 'Trustpilot country subdomain used for the upstream review page.', { type: 'string' }, 'uk'),

    stringArray('aspects', 'Aspect filters. Send repeated parameters or a comma-separated value.', [
      'service',
      'delivery',
    ]),
    query('date', 'Trustpilot review date filter.', { type: 'string' }, 'last30days'),
    stringArray('languages', 'Review language codes. Send repeated parameters or a comma-separated value.', [
      'en',
      'es',
    ]),
    boolean('replies', 'Filter reviews by whether the company replied.', true),
    query('search', 'Full-text term used to filter review content.', { type: 'string' }, 'customer service'),
    numberArray('stars', 'Star ratings to include. Send repeated parameters or a comma-separated value.', [4, 5], {
      minimum: 1,
      maximum: 5,
    }),
    stringArray('topics', 'Review topic identifiers. Send repeated parameters or a comma-separated value.', [
      'customer-service',
    ]),
    boolean('verified', 'Filter by Trustpilot verification status.', true),

    query('categoryId', 'Trustpilot category slug.', { type: 'string' }, 'internet'),
    boolean('claimed', 'Filter by whether the business has claimed its Trustpilot profile.', true),
    enumString(
      'sort',
      'Category listing order. The recent and newest shortcuts force their corresponding upstream order.',
      ['recommended', 'latest_review', 'latest', 'trustscore', 'reviews_count'],
      'trustscore',
    ),
    numberArray(
      'trustScore',
      'Trust score buckets to include. Send repeated parameters or a comma-separated value.',
      [4, 5],
      {
        minimum: 1,
        maximum: 5,
      },
    ),
    stringArray('subcategories', 'Subcategory slugs. Send repeated parameters or a comma-separated value.', [
      'software-company',
      'web-designer',
    ]),
    query('location', 'Location text used by the category listing.', { type: 'string' }, 'New York'),
    query('variant', 'Trustpilot category page variant.', { type: 'string' }, 'default'),
    boolean('forceRefresh', 'Bypass the stored category catalogue and refresh it from Trustpilot.', true, false),
    boolean('raw', 'Return the upstream payload instead of the curated response view.', true, false),

    query('category', 'Match a category slug in the company category list.', { type: 'string' }, 'software-company'),
    stringArray('categoryIn', 'Match any category in this list.', ['software-company', 'web-designer']),
    query('primaryCategory', 'Match the company primary-category slug.', { type: 'string' }, 'software-company'),
    stringArray('excludeCategory', 'Exclude companies whose primary category is in this list.', [
      'adult-entertainment',
    ]),
    stringArray('countryIn', 'Match any two-letter country code in this list.', ['US', 'CA']),
    query('city', 'Case-insensitive exact city match.', { type: 'string' }, 'New York'),
    number('minTrustScore', 'Minimum TrustScore.', 3.5, { minimum: 0, maximum: 5 }),
    number('maxTrustScore', 'Maximum TrustScore.', 5, { minimum: 0, maximum: 5 }),
    integer('minReviews', 'Minimum total number of reviews.', 20, { minimum: 0 }),
    integer('maxReviews', 'Maximum total number of reviews.', 5000, { minimum: 0 }),
    number('minStars', 'Minimum star rating.', 3, { minimum: 1, maximum: 5 }),
    number('maxStars', 'Maximum star rating.', 5, { minimum: 1, maximum: 5 }),
    integer('minReviews12mo', 'Minimum reviews received during the last 12 months.', 10, { minimum: 0 }),
    boolean('isUsingPaidFeatures', 'Filter by use of paid Trustpilot features.'),
    boolean('isAskingForReviews', 'Filter by whether the company asks customers for reviews.'),
    boolean('verifiedByGoogle', 'Filter by Google business verification status.'),
    boolean('hasEmail', 'Require a non-empty contact email.'),
    boolean('hasPhone', 'Require a non-empty contact phone number.'),
    boolean('hasWebsite', 'Require a non-empty website URL.'),
    boolean('hasSocial', 'Require at least one social profile.'),
    boolean('hasAddress', 'Require a non-empty business address.'),
    boolean('validEmailOnly', 'Require an email-shaped value and exclude contact-page URLs.'),
    boolean('validPhoneOnly', 'Require a phone value containing at least seven digits.'),
    boolean('noEmail', 'Require the contact email to be empty or missing.'),
    boolean('noWebsite', 'Require the website URL to be empty or missing.'),
    boolean('noSocial', 'Require the company to have no social profiles.'),
    number('minReplyPercentage', 'Minimum percentage of negative reviews answered by the company.', 25, {
      minimum: 0,
      maximum: 100,
    }),
    number('maxReplyPercentage', 'Maximum percentage of negative reviews answered by the company.', 30, {
      minimum: 0,
      maximum: 100,
    }),
    number('minAvgDaysToReply', 'Minimum average number of days the company takes to reply.', 3, {
      minimum: 0,
    }),
    number('maxAvgDaysToReply', 'Maximum average number of days the company takes to reply.', 14, {
      minimum: 0,
    }),
    query('language', 'Match a language code recorded for the company.', { type: 'string' }, 'en'),
    query('tag', 'Match a company tag.', { type: 'string' }, 'saas'),
    query('socialPlatform', 'Require a social profile on this platform.', { type: 'string' }, 'linkedin'),
    dateTime('updatedSince', 'Only include companies last seen on or after this timestamp.', '2026-01-01T00:00:00Z'),
    dateTime('firstSeenSince', 'Only include companies first seen on or after this timestamp.', '2025-01-01T00:00:00Z'),
    dateTime('notSeenSince', 'Only include companies last seen on or before this timestamp.', '2025-12-31T23:59:59Z'),
    dateTime('createdSince', 'Only include companies created on or after this timestamp.', '2025-01-01T00:00:00Z'),
    number('minLat', 'Minimum latitude for a geographic bounding box.', 40.4, {
      minimum: -90,
      maximum: 90,
    }),
    number('maxLat', 'Maximum latitude for a geographic bounding box.', 41, {
      minimum: -90,
      maximum: 90,
    }),
    number('minLng', 'Minimum longitude for a geographic bounding box.', -74.3, {
      minimum: -180,
      maximum: 180,
    }),
    number('maxLng', 'Maximum longitude for a geographic bounding box.', -73.6, {
      minimum: -180,
      maximum: 180,
    }),
    integer('limit', 'Maximum number of records returned per page.', 20, {
      minimum: 1,
      maximum: 100,
      default: 20,
    }),
    enumString('order', 'Sort direction.', ['asc', 'desc'], 'desc', 'desc'),
    stringArray('fields', 'Response fields to include. Send repeated parameters or a comma-separated value.', [
      'businessUnitId',
      'displayName',
      'trustScore',
    ]),
    boolean('refresh', 'Bypass the short-lived server-side analytics cache and recompute the response.', true, false),
    integer('sinceMs', 'Only include companies updated during this many milliseconds before now.', 86400000, {
      minimum: 1,
    }),
  ].map((parameter) => [`${parameter.in}:${parameter.name}`, parameter]),
);

const categoryQueries = ['page', 'country', 'claimed', 'sort', 'trustScore', 'subcategories', 'location', 'variant'];

const insightFilters = [
  'q',
  'category',
  'primaryCategory',
  'country',
  'language',
  'tag',
  'socialPlatform',
  'minTrustScore',
  'maxTrustScore',
  'minReviews',
  'maxReviews',
  'minStars',
  'maxStars',
  'verified',
  'claimed',
  'hasEmail',
  'hasPhone',
  'hasWebsite',
  'hasSocial',
  'hasAddress',
  'updatedSince',
  'firstSeenSince',
];

const leadFilters = [
  'q',
  'category',
  'categoryIn',
  'primaryCategory',
  'excludeCategory',
  'country',
  'countryIn',
  'city',
  'minTrustScore',
  'maxTrustScore',
  'minReviews',
  'maxReviews',
  'minStars',
  'maxStars',
  'minReviews12mo',
  'verified',
  'claimed',
  'isUsingPaidFeatures',
  'isAskingForReviews',
  'verifiedByGoogle',
  'hasEmail',
  'hasPhone',
  'hasWebsite',
  'hasSocial',
  'hasAddress',
  'validEmailOnly',
  'validPhoneOnly',
  'noEmail',
  'noWebsite',
  'noSocial',
  'minReplyPercentage',
  'maxReplyPercentage',
  'minAvgDaysToReply',
  'maxAvgDaysToReply',
  'language',
  'tag',
  'socialPlatform',
  'updatedSince',
  'firstSeenSince',
  'notSeenSince',
  'createdSince',
  'minLat',
  'maxLat',
  'minLng',
  'maxLng',
];

const leadControls = ['page', 'limit', 'sortBy', 'order'];

export const ENDPOINT_ENRICHMENTS = {
  'GET /trustpilot/category/{categoryId}': {
    tag: 'Categories',
    parameters: categoryQueries,
  },
  'GET /trustpilot/category/{categoryId}/companies': {
    tag: 'Categories',
    parameters: categoryQueries,
  },
  'GET /trustpilot/category/{categoryId}/recent': {
    tag: 'Categories',
    parameters: categoryQueries,
  },
  'GET /trustpilot/category/{categoryId}/newest': {
    tag: 'Categories',
    parameters: categoryQueries,
  },
  'GET /trustpilot/categories/all': {
    tag: 'Categories',
    parameters: ['forceRefresh', 'raw'],
  },
  'GET /trustpilot/insights/companies': {
    tag: 'Insights',
    parameters: [...insightFilters, 'page', 'limit', 'sortBy', 'order', 'fields', 'refresh'],
    overrides: {
      sortBy: enumString(
        'sortBy',
        'Company field used to order the result page.',
        [
          'trustScore',
          'numberOfReviews',
          'numberOfReviewsInLast12Months',
          'stars',
          'lastSeenAt',
          'firstSeenAt',
          'seenCount',
          'displayName',
        ],
        'lastSeenAt',
        'lastSeenAt',
      ),
    },
  },
  'GET /trustpilot/insights/companies/facets': {
    tag: 'Insights',
    parameters: [...insightFilters, 'refresh'],
  },
  'GET /trustpilot/insights/companies/top': {
    tag: 'Insights',
    parameters: ['categoryId', 'countryCode', 'minReviews', 'limit', 'refresh'],
    overrides: {
      limit: integer('limit', 'Maximum number of ranked companies returned.', 20, {
        minimum: 1,
        maximum: 100,
        default: 20,
      }),
    },
  },
  'GET /trustpilot/insights/companies/recent': {
    tag: 'Insights',
    remove: ['limi'],
    parameters: ['limit', 'sinceMs'],
    overrides: {
      limit: integer('limit', 'Maximum number of recently updated companies returned.', 50, {
        minimum: 1,
        maximum: 200,
        default: 50,
      }),
    },
  },
  'GET /trustpilot/insights/stats': {
    tag: 'Insights',
    parameters: ['refresh'],
  },
  'GET /trustpilot/data/leads': {
    tag: 'Lead generation',
    parameters: [...leadFilters, ...leadControls],
    overrides: leadOverrides(),
  },
  'GET /trustpilot/data/leads/unclaimed': {
    tag: 'Lead generation',
    parameters: [...leadFilters, ...leadControls],
    overrides: {
      ...leadOverrides(),
      claimed: boolean(
        'claimed',
        'Override the endpoint preset. The endpoint defaults to unclaimed companies.',
        false,
        false,
      ),
      hasEmail: boolean(
        'hasEmail',
        'Require a non-empty contact email. Enabled by default on this endpoint.',
        true,
        true,
      ),
    },
  },
  'GET /trustpilot/data/leads/weak-reply': {
    tag: 'Lead generation',
    parameters: [...leadFilters, ...leadControls],
    overrides: {
      ...leadOverrides(),
      minReviews: integer('minReviews', 'Minimum total reviews. This endpoint defaults to 20.', 20, {
        minimum: 0,
        default: 20,
      }),
      maxReplyPercentage: number(
        'maxReplyPercentage',
        'Match companies replying to no more than this percentage of negative reviews.',
        30,
        { minimum: 0, maximum: 100, default: 30 },
      ),
      minAvgDaysToReply: number(
        'minAvgDaysToReply',
        'Also match companies taking at least this many days to reply on average.',
        3,
        { minimum: 0, default: 3 },
      ),
    },
  },
};

function leadOverrides() {
  return {
    sortBy: enumString(
      'sortBy',
      'Company field used to order the lead list.',
      [
        'trustScore',
        'numberOfReviews',
        'numberOfReviewsInLast12Months',
        'stars',
        'lastSeenAt',
        'firstSeenAt',
        'activity.replyPercentage',
        'activity.averageDaysToReply',
      ],
      'trustScore',
    ),
  };
}

const TAGS = [
  ['Search', 'Company, category, and query suggestion discovery.'],
  ['Reviews', 'Company and consumer review retrieval.'],
  ['Categories', 'Category catalogue and category-company listings.'],
  ['Companies', 'Company profile lookup and enrichment.'],
  ['Insights', 'Persisted company dataset analytics and discovery.'],
  ['Lead generation', 'Filterable business prospecting endpoints.'],
  ['Health', 'Service health and diagnostics.'],
  ['Google', 'Google-backed business review search.'],
];

export function enrichOpenApi(spec) {
  spec.externalDocs = {
    description: 'Subscribe and obtain a RapidAPI key',
    url: RAPIDAPI_URL,
  };
  spec.tags = TAGS.map(([name, description]) => ({ name, description }));

  for (const [route, operation] of operations(spec)) {
    const enrichment = ENDPOINT_ENRICHMENTS[route];
    const remove = new Set(enrichment?.remove || []);
    const existing = (operation.parameters || [])
      .filter((parameter) => !remove.has(parameter.name))
      .map((parameter) => mergeParameter(parameter, enrichment?.overrides?.[parameter.name]));

    const byKey = new Map(existing.map((parameter) => [parameterKey(parameter), parameter]));
    for (const name of enrichment?.parameters || []) {
      const override = enrichment?.overrides?.[name];
      const parameter = override || cloneParameter(PARAMETER_CATALOGUE.get(`query:${name}`));
      if (!parameter) throw new Error(`No query-parameter definition for ${name} on ${route}.`);
      const key = parameterKey(parameter);
      byKey.set(key, mergeParameter(byKey.get(key), parameter));
    }

    operation.parameters = [...byKey.values()];
    operation.tags = [enrichment?.tag || inferTag(route)];
  }

  return spec;
}

export function renderParameterEnrichmentMarkdown(spec, mcpSnapshot) {
  const advertised = mcpParameterMap(mcpSnapshot);
  const sections = [];

  for (const [route, operation] of operations(spec)) {
    const [method, endpoint] = route.split(' ', 2);
    const originalNames = advertised.get(route) || new Set();
    const removed = new Set(ENDPOINT_ENRICHMENTS[route]?.remove || []);
    const missing = (operation.parameters || []).filter(
      (parameter) => parameter.in === 'query' && (!originalNames.has(parameter.name) || removed.has(parameter.name)),
    );
    if (!missing.length) continue;

    const rows = missing.map((parameter) => {
      const schema = parameter.schema || {};
      return [
        `\`${parameter.name}\``,
        schemaType(schema),
        parameter.required ? 'Yes' : 'No',
        markdownValue(schema.default),
        markdownValue(parameter.example),
        escapeCell(parameter.description || ''),
      ];
    });

    sections.push(
      [
        `## ${method} \`${endpoint}\``,
        '',
        '| Parameter | Type | Required | Default | Example | Description |',
        '| --- | --- | --- | --- | --- | --- |',
        ...rows.map((row) => `| ${row.join(' | ')} |`),
      ].join('\n'),
    );
  }

  return [
    '# RapidAPI query-parameter enrichment',
    '',
    `Use this alongside the importable \`openapi.json\` when editing [Trustpilot on RapidAPI](${RAPIDAPI_URL}).`,
    '',
    'This file lists parameters that are missing from the current RapidAPI MCP catalogue. The OpenAPI file also enriches every existing parameter with a type, description, example, limits, and defaults where applicable.',
    '',
    '> Arrays use OpenAPI `style: form` and `explode: true`, so clients can send repeated query parameters. The API also accepts comma-separated values where noted.',
    '',
    ...sections.flatMap((section) => [section, '']),
  ].join('\n');
}

function mergeParameter(existing, preferred) {
  if (!existing && !preferred) return undefined;
  if (!preferred) {
    const catalogue = PARAMETER_CATALOGUE.get(`${existing.in}:${existing.name}`);
    preferred = catalogue;
  }
  if (!preferred) return existing;
  if (!existing) return cloneParameter(preferred);

  return {
    ...existing,
    ...cloneParameter(preferred),
    required: existing.required || preferred.required || false,
    schema: {
      ...(existing.schema || {}),
      ...(preferred.schema || {}),
    },
  };
}

function cloneParameter(parameter) {
  return parameter ? structuredClone(parameter) : undefined;
}

function parameterKey(parameter) {
  return `${parameter.in}:${parameter.name}`;
}

function* operations(spec) {
  for (const [endpoint, pathItem] of Object.entries(spec.paths || {})) {
    for (const [method, operation] of Object.entries(pathItem || {})) {
      if (!['get', 'post', 'put', 'patch', 'delete', 'options', 'head'].includes(method)) continue;
      yield [`${method.toUpperCase()} ${endpoint}`, operation];
    }
  }
}

function inferTag(route) {
  const endpoint = route.slice(route.indexOf(' ') + 1);
  if (endpoint === '/trustpilot/health') return 'Health';
  if (endpoint === '/business/reviews') return 'Google';
  if (endpoint.includes('/reviews') || endpoint === '/') return 'Reviews';
  if (endpoint.includes('/category') || endpoint.includes('/categories')) return 'Categories';
  if (endpoint.includes('/company/details')) return 'Companies';
  return 'Search';
}

function mcpParameterMap(snapshot) {
  const result = new Map();
  for (const tool of snapshot?.tools || []) {
    const properties = tool.inputSchema?.properties || {};
    const endpoint = properties._endpoint?.default;
    const method = String(properties._method?.default || 'GET').toUpperCase();
    if (!endpoint) continue;
    result.set(`${method} ${endpoint}`, new Set(Object.keys(properties).filter((name) => !name.startsWith('_'))));
  }
  return result;
}

function schemaType(schema) {
  if (schema.type !== 'array') return `\`${schema.type || 'string'}\``;
  return `\`array<${schema.items?.type || 'string'}>\``;
}

function markdownValue(value) {
  if (value === undefined) return '—';
  const rendered = Array.isArray(value) ? value.join(', ') : String(value);
  return `\`${escapeCell(rendered)}\``;
}

function escapeCell(value) {
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
}
