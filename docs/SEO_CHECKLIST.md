# InzaTech SEO Checklist

## Technical SEO

- [x] `metadataBase` configured from `NEXT_PUBLIC_SITE_URL`
- [x] Global `title` template (`%s | InzaTech`) and default title
- [x] Unique titles and descriptions across all static and dynamic routes
- [x] Canonical URLs on all public routes
- [x] `src/app/robots.ts` implemented
- [x] `src/app/sitemap.ts` implemented and deduplicated
- [x] Custom `src/app/not-found.tsx` with `noindex, follow`
- [x] `generateStaticParams()` added to all catalog dynamic routes
- [x] No metadata inside Client Components
- [x] No fabricated Google verification token

## Structured Data

- [x] `Organization` and `WebSite` on root layout
- [x] `CollectionPage` and `BreadcrumbList` on `/explore` and `/portals/[slug]`
- [x] `SoftwareApplication` and `BreadcrumbList` on `/explore/[slug]`, `/ai-apps/[slug]`, `/widgets/[slug]`
- [x] `BlogPosting` and `BreadcrumbList` on `/blog/[slug]`
- [ ] Validate deployed pages with Google Rich Results Test

## External & Deployment Verification

- [ ] Set `NEXT_PUBLIC_SITE_URL` in production if custom domain is added
- [ ] Set `GOOGLE_SITE_VERIFICATION` in production environment variables
- [ ] Verify `/robots.txt` and `/sitemap.xml` on `https://inzatech.poshaf.workers.dev`
- [ ] Submit sitemap in Google Search Console
- [ ] Run PageSpeed Insights on key routes after deploy
- [ ] Connect real `lastModified`, `datePublished`, and `dateModified` once Notion / Blog Aggregator APIs are integrated
