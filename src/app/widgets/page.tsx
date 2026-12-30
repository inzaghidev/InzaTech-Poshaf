import { PanelsTopLeft } from "lucide-react";
import type { Metadata } from "next";
import { DirectoryPage } from "@/components/directory-page";
import { widgets } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Widgets",
  description:
    "Browse independent InzaTech widgets for weather, stocks, news, translation, conversion, calculation, timers, and calendars.",
  path: "/widgets",
});

export default function WidgetsPage() {
  return (
    <DirectoryPage
      eyebrow="Widgets"
      title="Useful information, kept within reach."
      description="Browse independent widgets for everyday reference, utility, and time-based tasks."
      items={widgets}
      basePath="/widgets"
      icon={PanelsTopLeft}
      note="Widget data is local or mock data until an approved provider is connected."
    />
  );
}
