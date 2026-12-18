import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/directory-page";
import { widgets } from "@/lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = widgets.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "Widget" };
}

export default async function WidgetDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = widgets.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <DetailPage item={item} kind="Widget" />;
}
