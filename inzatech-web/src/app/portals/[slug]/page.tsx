import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/directory-page";
import { portals } from "@/lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = portals.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "Portal" };
}

export default async function PortalDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = portals.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <DetailPage item={item} kind="Portal" />;
}
