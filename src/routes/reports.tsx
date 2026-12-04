import { createFileRoute } from "@tanstack/react-router";
import { ReportsPage } from "@/components/dashboard/pages";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports | Retain" },
      { name: "description", content: "Download customer intelligence summaries and sample data." },
      { property: "og:title", content: "Reports | Retain" },
      {
        property: "og:description",
        content: "Download customer intelligence summaries and sample data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportsPage,
});
