import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/directory-page";
import { JsonLd } from "@/components/json-ld";
import { portals } from "@/lib/catalog";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return portals.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = portals.find((entry) => entry.slug === slug);
  if (!item) return { title: "Portal Not Found", robots: { index: false } };
  return buildMetadata({
    title: item.title,
    description: item.description,
    path: `/portals/${item.slug}`,
  });
}

export default async function PortalDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = portals.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: item.title,
            description: item.description,
            path: `/portals/${item.slug}`,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portals", path: "/portals" },
            { name: item.title, path: `/portals/${item.slug}` },
          ]),
        ]}
      />
      <DetailPage item={item} kind="Portal" />
    </>
  );
}
