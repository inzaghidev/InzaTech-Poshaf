import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/directory-page";
import { JsonLd } from "@/components/json-ld";
import { widgets } from "@/lib/catalog";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildSoftwareApplicationSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return widgets.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = widgets.find((entry) => entry.slug === slug);
  if (!item) return { title: "Widget Not Found", robots: { index: false } };
  return buildMetadata({
    title: item.title,
    description: item.description,
    path: `/widgets/${item.slug}`,
  });
}

export default async function WidgetDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = widgets.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd
        data={[
          buildSoftwareApplicationSchema({
            name: item.title,
            description: item.description,
            path: `/widgets/${item.slug}`,
            applicationCategory: "UtilitiesApplication",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Widgets", path: "/widgets" },
            { name: item.title, path: `/widgets/${item.slug}` },
          ]),
        ]}
      />
      <DetailPage item={item} kind="Widget" />
    </>
  );
}
