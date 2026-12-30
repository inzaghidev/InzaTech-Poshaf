# InzaTech SEO Implementation

## Created Files

- `src/lib/seo.ts` — Centralized SEO constants, URL helper, `buildMetadata()`, and JSON-LD schema builders.
- `src/components/json-ld.tsx` — Server Component for safe `<script type="application/ld+json">` rendering.
- `src/app/robots.ts` — App Router `robots.txt` route.
- `src/app/sitemap.ts` — App Router `sitemap.xml` route.
- `src/app/not-found.tsx` — Custom 404 page with `noindex, follow`.
- `docs/SEO_GUIDE.md` — Architecture and conventions.
- `docs/SEO_IMPLEMENTATION.md` — This implementation summary.
- `docs/SEO_CHECKLIST.md` — Pre-launch and post-launch verification checklist.

## Modified Files

- `src/app/layout.tsx` — Added `metadataBase`, `applicationName`, `keywords`, `authors`, `creator`, `publisher`, `alternates.canonical`, `robots`, `openGraph`, `twitter`, optional `verification.google`, and `Organization` + `WebSite` JSON-LD.
- `src/app/page.tsx` — Updated metadata via `buildMetadata()` with `absoluteTitle: true`.
- `src/app/explore/page.tsx` — Updated metadata + `CollectionPage` and `BreadcrumbList` JSON-LD.
- `src/app/calculators/page.tsx`, `src/app/converters/page.tsx`, `src/app/formatters/page.tsx`, `src/app/generators/page.tsx` — Updated metadata via `buildMetadata()`.
- `src/app/ai-apps/page.tsx`, `src/app/widgets/page.tsx`, `src/app/portals/page.tsx`, `src/app/blog/page.tsx`, `src/app/services/page.tsx` — Updated metadata via `buildMetadata()`.
- `src/app/explore/[slug]/page.tsx` — Added `generateStaticParams()`, `buildMetadata()`, `SoftwareApplication` + `BreadcrumbList` JSON-LD.
- `src/app/ai-apps/[slug]/page.tsx` — Added `generateStaticParams()`, `buildMetadata()`, `SoftwareApplication` + `BreadcrumbList` JSON-LD.
- `src/app/widgets/[slug]/page.tsx` — Added `generateStaticParams()`, `buildMetadata()`, `SoftwareApplication` + `BreadcrumbList` JSON-LD.
- `src/app/portals/[slug]/page.tsx` — Added `generateStaticParams()`, `buildMetadata()`, `CollectionPage` + `BreadcrumbList` JSON-LD.
- `src/app/blog/[slug]/page.tsx` — Added `generateStaticParams()`, `buildMetadata()` (`type: "article"`), `BlogPosting` + `BreadcrumbList` JSON-LD.

## Google Search Console Setup

1. Add `GOOGLE_SITE_VERIFICATION` to your Cloudflare Workers / deployment environment variables with the token provided by Google Search Console.
2. Deploy the site so the `<meta name="google-site-verification" ...>` tag is rendered in `<head>`.
3. Verify ownership in Google Search Console.
4. Submit `https://inzatech.poshaf.workers.dev/sitemap.xml`.
5. Use URL Inspection on key routes (`/`, `/explore`, `/ai-apps`, `/widgets`, `/portals`, `/blog`).
