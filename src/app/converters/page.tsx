import type { Metadata } from "next";
import { ToolCategoryPage } from "@/components/directory-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Converters",
  description:
    "Browse common, engineering, electricity, fluid, and heat converters on InzaTech.",
  path: "/converters",
});

export default function ConvertersPage() {
  return (
    <ToolCategoryPage
      eyebrow="Explore"
      title="Converters"
      description="Convert everyday, engineering, electrical, fluid, and heat values with focused utility workspaces."
      items={[
        "Common Converters",
        "Engineering Converters",
        "Electricity Converters",
        "Fluid Converters",
        "Heat Converters",
      ]}
      note="Each converter workspace is prepared with local data and can be connected to a dedicated provider later."
    />
  );
}
