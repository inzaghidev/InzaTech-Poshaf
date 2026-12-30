import type { Metadata } from "next";
import { ToolCategoryPage } from "@/components/directory-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Formatters",
  description:
    "Browse text formatters, code formatters, beautifiers, and minifier tools on InzaTech.",
  path: "/formatters",
});

export default function FormattersPage() {
  return (
    <ToolCategoryPage
      eyebrow="Explore"
      title="Formatters"
      description="Improve the structure and readability of text and code with focused formatting workspaces."
      items={[
        "Text Formatters",
        "Code Formatters",
        "Beautifiers",
        "Minifier",
      ]}
      note="Formatting workspaces are designed for local processing and will keep data out of external provider services."
    />
  );
}
