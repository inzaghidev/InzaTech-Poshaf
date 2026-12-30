# InzaTech SEO Guide

This guide describes the SEO architecture and conventions for InzaTech (`https://inzatech.poshaf.workers.dev`).

## 1. Centralized Configuration

All site-wide SEO defaults live in `src/lib/seo.ts`:

- `SITE_URL` — read from `NEXT_PUBLIC_SITE_URL`, defaulting to `https://inzatech.poshaf.workers.dev`.
- `SITE_NAME` — `InzaTech`.
- `DEFAULT_TITLE` — `InzaTech - AI Utility Platform`.
- `TITLE_TEMPLATE` — `%s | InzaTech`.
- `DEFAULT_DESCRIPTION` — platform summary used as fallback metadata.
- `GOOGLE_SITE_VERIFICATION` — optional environment variable for Google Search Console HTML meta tag verification. Never hardcode or invent a token.

## 2. Metadata Conventions

- **Never** export `metadata` or `generateMetadata()` from Client Components (`"use client"`).
- Use `buildMetadata()` from `src/lib/seo.ts` for every public page so canonical URLs, `robots`, `openGraph`, and `twitter` stay consistent.
- Use `absoluteTitle: true` only on the homepage (`/`).
- Set `robots: { index: false, follow: true }` on `not-found.tsx` and missing dynamic slugs.

## 3. Canonical URL Strategy

- Every indexable page emits an absolute canonical URL via `alternates.canonical`.
- Canonical URLs are normalized by `absoluteUrl()` with no trailing slash (except root).

## 4. Structured Data (JSON-LD)

Render JSON-LD via the Server Component `src/components/json-ld.tsx`:

- **Root Layout (`src/app/layout.tsx`)**: `Organization` + `WebSite`.
- **Directory pages (`/explore`)**: `CollectionPage` + `BreadcrumbList`.
- **Tool, AI App, Widget detail pages**: `SoftwareApplication` + `BreadcrumbList`.
- **Portal detail pages**: `CollectionPage` + `BreadcrumbList`.
- **Blog detail pages**: `BlogPosting` + `BreadcrumbList`.

Do not add fabricated ratings, reviews, or unverified author metadata.

## 5. Sitemap & Robots

- `src/app/sitemap.ts` generates `/sitemap.xml` dynamically from static routes and `src/lib/catalog.ts`, deduplicating URLs.
- `src/app/robots.ts` generates `/robots.txt`, allowing public pages, disallowing `/api/`, and referencing `/sitemap.xml`.

## 6. External Content Sources (Future Integration)

- Currently, all routes render from local static data in `src/lib/catalog.ts` with `generateStaticParams()` for fast Workers pre-rendering.
- When connecting **Notion API** (Portals) or **Inzaghi's Blog Aggregator / Blogger API** (Blog), fetch published entries server-side inside `sitemap.ts` and `generateMetadata()`, include real `lastModified` / `datePublished` / `dateModified` timestamps, and keep all API credentials strictly server-side.
