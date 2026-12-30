import { Bot } from "lucide-react";
import type { Metadata } from "next";
import { DirectoryPage } from "@/components/directory-page";
import { aiApps } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Apps",
  description:
    "Explore focused AI workspaces for conversation, code generation, image creation, and writing on InzaTech.",
  path: "/ai-apps",
});

export default function AiAppsPage() {
  return (
    <DirectoryPage
      eyebrow="AI Apps"
      title="Focused AI workspaces, when you need them."
      description="Choose a clear task, then use a purpose-built interface for conversation, code, imagery, or writing."
      items={aiApps}
      basePath="/ai-apps"
      icon={Bot}
      note="These interfaces are mock-only until an approved AI provider is configured."
    />
  );
}
