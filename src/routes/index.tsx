import { createFileRoute } from "@tanstack/react-router";
import { OverviewPage } from "@/components/dashboard/pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview | Retain" },
      {
        name: "description",
        content: "A complete picture of customer value, segments, revenue and retention.",
      },
      { property: "og:title", content: "Overview | Retain" },
      {
        property: "og:description",
        content: "A complete picture of customer value, segments, revenue and retention.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OverviewPage,
});
