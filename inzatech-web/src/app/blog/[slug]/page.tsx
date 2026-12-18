import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/directory-page";
import { articles } from "@/lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = articles.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "Blog Media" };
}

export default async function ArticleDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = articles.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <DetailPage item={item} kind="Blog Media · Local editorial preview" />;
}
