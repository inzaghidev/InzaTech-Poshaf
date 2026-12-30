import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { JsonLd } from "@/components/json-ld";
import { aiApps, articles, portals, toolGroups, widgets } from "@/lib/catalog";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sitemap",
  description:
    "Browse the complete HTML sitemap of InzaTech — including tools, AI apps, widgets, portals, blog articles, and services.",
  path: "/sitemap",
});

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const primaryPages = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore Tools" },
  { href: "/calculators", label: "Calculators" },
  { href: "/converters", label: "Converters" },
  { href: "/formatters", label: "Formatters" },
  { href: "/generators", label: "Generators & Utilities" },
  { href: "/ai-apps", label: "AI Apps" },
  { href: "/widgets", label: "Widgets" },
  { href: "/portals", label: "Portals" },
  { href: "/blog", label: "Blog & Media" },
  { href: "/services", label: "Services" },
  { href: "/sitemap.xml", label: "XML Sitemap" },
];

export default function SitemapPage() {
  return (
    <AppShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sitemap", path: "/sitemap" },
        ])}
      />
      <section className="border-b border-border bg-muted">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-18">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Sitemap
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Navigate the entire InzaTech ecosystem.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            A structured index of every public page, tool, AI app, widget,
            portal, and article on InzaTech. Looking for the machine-readable
            feed? View{" "}
            <Link
              href="/sitemap.xml"
              className="font-medium text-primary hover:underline"
            >
              sitemap.xml
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">
              Main Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {primaryPages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">AI Apps</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {aiApps.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/ai-apps/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Portals</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {portals.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/portals/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Widgets</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {widgets.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/widgets/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">
              Blog &amp; Media
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {articles.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            Explore Tools
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {toolGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3 className="font-semibold text-foreground">{group.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Link
                        href={`/explore/${toSlug(item)}`}
                        className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                      >
                        <ArrowRight size={14} aria-hidden="true" />
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
