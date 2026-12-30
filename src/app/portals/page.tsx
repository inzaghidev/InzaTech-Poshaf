import { LibraryBig } from "lucide-react";
import type { Metadata } from "next";
import { DirectoryPage } from "@/components/directory-page";
import { portals } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portals",
  description:
    "Discover InzaTech portals for technology tutorials, IT project lists, language learning, education, careers, and community resources.",
  path: "/portals",
});

export default function PortalsPage() {
  return (
    <DirectoryPage
      eyebrow="Portals"
      title="Purposeful places to keep learning."
      description="Explore focused knowledge destinations without mixing them into tools or AI workspaces."
      items={portals}
      basePath="/portals"
      icon={LibraryBig}
      note="Portal content uses local descriptions while dedicated content sources are planned."
    />
  );
}
