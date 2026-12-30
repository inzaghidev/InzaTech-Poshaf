import type { Metadata } from "next";
import { ToolCategoryPage } from "@/components/directory-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Generators & Utilities",
  description:
    "Browse file converters, generators, everyday utilities, and tester tools on InzaTech.",
  path: "/generators",
});

export default function GeneratorsPage() {
  return (
    <ToolCategoryPage
      eyebrow="Explore"
      title="Generators"
      description="Create files, generate values, run quick utilities, and access practical testing tools from one place."
      items={[
        "File Converter",
        "Generators",
        "Utilities",
        "Tester Tools",
      ]}
      note="These workspaces are local previews ready for task-specific implementation."
    />
  );
}
