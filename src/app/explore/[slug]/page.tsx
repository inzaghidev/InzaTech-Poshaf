import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/directory-page";
import { JsonLd } from "@/components/json-ld";
import { tools } from "@/lib/catalog";
import {
  buildBreadcrumbSchema,
  buildMetadata,
  buildSoftwareApplicationSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return tools.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = tools.find((entry) => entry.slug === slug);
  if (!item) return { title: "Tool Not Found", robots: { index: false } };
  return buildMetadata({
    title: item.title,
    description: item.description,
    path: `/explore/${item.slug}`,
  });
}

export default async function ToolDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = tools.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd
        data={[
          buildSoftwareApplicationSchema({
            name: item.title,
            description: item.description,
            path: `/explore/${item.slug}`,
            applicationCategory: "UtilitiesApplication",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Explore Tools", path: "/explore" },
            { name: item.title, path: `/explore/${item.slug}` },
          ]),
        ]}
      />
      <DetailPage item={item} kind="Tool" />
    </>
  );
}
