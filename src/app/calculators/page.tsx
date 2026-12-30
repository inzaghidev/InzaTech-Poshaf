import type { Metadata } from "next";
import { ToolCategoryPage } from "@/components/directory-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Calculators",
  description:
    "Browse practical, mathematical, statistical, geometry, health, and finance calculators on InzaTech.",
  path: "/calculators",
});

export default function CalculatorsPage() {
  return (
    <ToolCategoryPage
      eyebrow="Explore"
      title="Calculators"
      description="Move from numbers to answers with practical calculators for common and specialized calculations."
      items={[
        "Calculations Calculator",
        "Mathematics Calculator",
        "Statistics Calculator",
        "Geometry Calculator",
        "Health Calculator",
        "Finance Calculator",
      ]}
      note="Calculator workspaces use local logic and clearly labeled sample values until dedicated tools are implemented."
    />
  );
}
