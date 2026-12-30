import type { MetadataRoute } from "next";
import { aiApps, articles, portals, tools, widgets } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/explore", changeFrequency: "weekly", priority: 0.9 },
    { path: "/calculators", changeFrequency: "weekly", priority: 0.85 },
    { path: "/converters", changeFrequency: "weekly", priority: 0.85 },
    { path: "/formatters", changeFrequency: "weekly", priority: 0.85 },
    { path: "/generators", changeFrequency: "weekly", priority: 0.85 },
    { path: "/ai-apps", changeFrequency: "weekly", priority: 0.9 },
    { path: "/widgets", changeFrequency: "weekly", priority: 0.85 },
    { path: "/portals", changeFrequency: "weekly", priority: 0.85 },
    { path: "/blog", changeFrequency: "daily", priority: 0.85 },
    { path: "/services", changeFrequency: "monthly", priority: 0.7 },
    { path: "/sitemap", changeFrequency: "monthly", priority: 0.5 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const seen = new Set(entries.map((entry) => entry.url));

  const addDynamic = (
    items: ReadonlyArray<{ slug: string }>,
    prefix: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
  ) => {
    for (const item of items) {
      const url = absoluteUrl(`${prefix}/${item.slug}`);
      if (seen.has(url)) continue;
      seen.add(url);
      entries.push({ url, changeFrequency, priority });
    }
  };

  addDynamic(tools, "/explore", "monthly", 0.7);
  addDynamic(aiApps, "/ai-apps", "weekly", 0.8);
  addDynamic(widgets, "/widgets", "monthly", 0.7);
  addDynamic(portals, "/portals", "weekly", 0.8);
  addDynamic(articles, "/blog", "monthly", 0.7);

  return entries;
}
