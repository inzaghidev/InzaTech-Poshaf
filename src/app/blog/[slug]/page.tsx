import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/directory-page";
import { JsonLd } from "@/components/json-ld";
import { articles } from "@/lib/catalog";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = articles.find((entry) => entry.slug === slug);
  if (!item) return { title: "Article Not Found", robots: { index: false } };
  return buildMetadata({
    title: item.title,
    description: item.description,
    path: `/blog/${item.slug}`,
    type: "article",
  });
}

export default async function ArticleDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = articles.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd
        data={[
          buildArticleSchema({
            headline: item.title,
            description: item.description,
            path: `/blog/${item.slug}`,
            authorName: "InzaTech",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog & Media", path: "/blog" },
            { name: item.title, path: `/blog/${item.slug}` },
          ]),
        ]}
      />
      <DetailPage item={item} kind="Blog Media · Local editorial preview" />
    </>
  );
}
