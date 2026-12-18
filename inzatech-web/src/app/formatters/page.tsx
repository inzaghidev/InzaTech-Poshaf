import type { Metadata } from "next";
import { ToolCategoryPage } from "@/components/directory-page";

export const metadata: Metadata = {
  title: "Formatters",
  description:
    "Browse text, code, beautifier, and minifier tools.",
};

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
