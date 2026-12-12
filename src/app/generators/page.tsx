import type { Metadata } from "next";
import { ToolCategoryPage } from "@/components/directory-page";

export const metadata: Metadata = {
  title: "Generators",
  description:
    "Browse file, generator, utility, and tester tools.",
};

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
