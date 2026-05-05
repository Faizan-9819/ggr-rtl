# Tenant Website Blogs Integration Guide (Next.js Public Site)

Last updated: 2026-05-05
Backend base: `{{API_BASE_URL}}`
Public APIs: no JWT

## 1) Purpose
Use this guide for the **tenant website frontend** (public-facing Next.js site).

Two modes are supported:
- **Production domain-based** (recommended in production)
- **Slug-based fallback** (recommended for local/dev preview)

## 2) Public Routing Modes

### 2.1 Domain-based mode (production)
Routes:
- `GET /api/v1/public/blogs`
- `GET /api/v1/public/blogs/:slug`

Required header:
- `Host: tenant-domain.com`

Backend resolves tenant+site by active domain mapping.

### 2.2 Slug-based mode (development)
Routes:
- `GET /api/v1/public/tenants/:tenantSlug/sites/:siteSlug/blogs`
- `GET /api/v1/public/tenants/:tenantSlug/sites/:siteSlug/blogs/:slug`

Use this for localhost/dev where host-domain mapping may not exist.

## 2.3 Dev Slug Discovery (independent of dashboard)
Website developers can discover published tenant/site slugs without dashboard auth:

`GET /api/v1/public/dev/sites`

Optional filter:
- `tenantSlug` string

Example:
`GET /api/v1/public/dev/sites?tenantSlug=acme`

Response:
```json
{
  "mode": "DEV_SLUG_DISCOVERY",
  "tenants": [
    {
      "tenant": { "id": 12, "name": "Acme", "slug": "acme" },
      "sites": [
        {
          "id": 7,
          "name": "Acme Main",
          "slug": "main",
          "primaryDomain": "acme.com"
        }
      ]
    }
  ]
}
```

Notes:
- Endpoint is enabled only when `ENABLE_PUBLIC_DEV_SLUG_DISCOVERY=true` (defaults to enabled outside production).
- In production, keep it disabled unless explicitly needed.

## 3) Query Params
List endpoints:
- `page` default `1`
- `limit` default `12`, max `50`
- `locale` optional (`en` or `nl`)
- `search` optional string
- `categorySlug` optional string
- `subcategorySlug` optional string
- `authorSlug` optional string
- `tagSlug` optional string
- `isFeatured` optional boolean
- `isPinned` optional boolean

Detail endpoints:
- `locale` optional (`en` or `nl`)

## 4) Public List Response (cards)
Both domain-based and slug-based list routes return:

```json
{
  "tenant": { "id": 12, "name": "Acme", "slug": "acme" },
  "site": { "id": 7, "name": "Acme Main", "slug": "main" },
  "meta": { "total": 42, "page": 1, "limit": 12, "totalPages": 4 },
  "blogs": [
    {
      "id": 101,
      "siteId": 7,
      "slug": "how-to-grow-leads",
      "title": "How to Grow Leads",
      "excerpt": "...",
      "coverImageUrl": "https://cdn...",
      "metaTitle": "How to Grow Leads",
      "metaDescription": "...",
      "status": "PUBLISHED",
      "isPublished": true,
      "isFeatured": true,
      "isPinned": false,
      "pinnedAt": null,
      "publishedAt": "2026-04-30T10:00:00.000Z",
      "readingTimeMinutes": 4,
      "author": { "id": 5, "slug": "adil", "name": "Adil" },
      "category": { "id": 9, "slug": "marketing", "name": "Marketing" },
      "subcategory": { "id": 12, "slug": "seo", "name": "SEO" },
      "tags": [
        { "id": 20, "slug": "growth", "name": "Growth" },
        { "id": 21, "slug": "lead-gen", "name": "Lead Gen" }
      ],
      "createdAt": "2026-04-30T09:00:00.000Z",
      "updatedAt": "2026-04-30T10:00:00.000Z"
    }
  ]
}
```

Only published posts are returned.

## 5) Public Detail Response
Both domain-based and slug-based detail routes return:

```json
{
  "tenant": { "id": 12, "name": "Acme", "slug": "acme" },
  "site": { "id": 7, "name": "Acme Main", "slug": "main" },
  "blog": {
    "id": 101,
    "siteId": 7,
    "slug": "how-to-grow-leads",
    "title": "How to Grow Leads",
    "excerpt": "...",
    "content": "<p>...</p>",
    "coverImageUrl": "https://cdn...",
    "metaTitle": "How to Grow Leads",
    "metaDescription": "...",
    "canonicalUrl": "https://acme.com/blog/how-to-grow-leads",
    "ogImageUrl": "https://cdn...",
    "status": "PUBLISHED",
    "isPublished": true,
    "isFeatured": true,
    "isPinned": false,
    "pinnedAt": null,
    "publishedAt": "2026-04-30T10:00:00.000Z",
    "scheduledAt": null,
    "readingTimeMinutes": 4,
    "defaultLocale": "en",
    "author": { "id": 5, "slug": "adil", "name": "Adil", "bio": "Growth strategist" },
    "category": { "id": 9, "slug": "marketing", "name": "Marketing", "description": null },
    "subcategory": { "id": 12, "slug": "seo", "name": "SEO", "description": null },
    "tags": [
      { "id": 20, "slug": "growth", "name": "Growth" },
      { "id": 21, "slug": "lead-gen", "name": "Lead Gen" }
    ],
    "assets": [],
    "createdAt": "2026-04-30T09:00:00.000Z",
    "updatedAt": "2026-04-30T10:00:00.000Z"
  }
}
```

Public website detail is optimized for rendering and does not include full `translations[]`.

## 6) Next.js App Router Structure (Recommended)

### 6.1 Production domain-based
- `app/blog/page.tsx` -> list
- `app/blog/[slug]/page.tsx` -> detail

In server components / route handlers, forward host header when calling backend.

### 6.2 Slug-based dev preview
- `app/[tenantSlug]/[siteSlug]/blog/page.tsx`
- `app/[tenantSlug]/[siteSlug]/blog/[slug]/page.tsx`

Call slug-based backend routes directly.

## 7) Fetching Patterns (Next.js)

### 7.1 Server-side list fetch (domain-based)
```ts
const params = new URLSearchParams({
  page: '1',
  limit: '12',
  locale: 'en',
  search: 'web',
  categorySlug: 'marketing',
  tagSlug: 'growth'
});

const res = await fetch(`${API_BASE_URL}/api/v1/public/blogs?${params.toString()}`, {
  headers: { Host: requestHost },
  next: { revalidate: 120 }
});
```

### 7.2 Server-side detail fetch
```ts
const res = await fetch(`${API_BASE_URL}/api/v1/public/blogs/${slug}?locale=en`, {
  headers: { Host: requestHost },
  next: { revalidate: 120 }
});
```

Use `revalidateTag` or `revalidatePath` on your own publish webhook/event if needed.

## 8) SEO Implementation Checklist (Next.js)
- Use detail API in `generateMetadata`.
- Populate:
  - `title` <- `blog.metaTitle || blog.title`
  - `description` <- `blog.metaDescription || blog.excerpt`
  - canonical <- `blog.canonicalUrl` when present
  - OpenGraph image <- `blog.ogImageUrl || blog.coverImageUrl`
- Use backend slug directly in URLs.
- Render `publishedAt` + `readingTimeMinutes` on page.
- Optionally render taxonomy chips: author/category/tags.

## 9) Locale Behavior
Backend locale fallback order:
1. requested locale
2. `en`
3. `nl`

So frontend can request locale safely even if translation is missing.

## 10) Rate Limits
- Public list: `120 req / 60 sec`
- Public detail: `180 req / 60 sec`
- If exceeded: HTTP `429`

Frontend best practice:
- Avoid client-side polling.
- Use Next.js server caching (`revalidate`) for list/detail pages.
- Deduplicate concurrent requests.

## 11) Error Handling
- `404`: site/domain/blog not found or not published
- `429`: too many requests
- `500`: fallback page + retry button

## 12) Production Readiness Checklist for Website Team
- Domain mode is enabled and DNS/domain mapping active.
- Host header passed correctly from frontend runtime/proxy.
- Slug fallback used only in dev/staging preview.
- Rich text HTML rendered with safe sanitization policy.
- Metadata wired in `generateMetadata`.
- Cache revalidation strategy defined.

## 13) Updated Points For Public Website Integration
- Added public list filters: `search`, `categorySlug`, `subcategorySlug`, `authorSlug`, `tagSlug`, `isFeatured`, `isPinned`.
- Added `isFeatured`, `isPinned`, `pinnedAt` to list/detail payloads.
- Added public taxonomy fields in payload: `author`, `category`, `subcategory`, `tags`.
- Locale-aware taxonomy labels now follow same locale fallback behavior as blog content.
