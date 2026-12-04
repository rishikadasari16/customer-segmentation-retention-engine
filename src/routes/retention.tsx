import { createFileRoute } from "@tanstack/react-router";
import { RetentionPage } from "@/components/dashboard/pages";

export const Route = createFileRoute("/retention")({
  head: () => ({
    meta: [
      { title: "Retention Analytics | Retain" },
      { name: "description", content: "Track monthly customer retention and cohort performance." },
      { property: "og:title", content: "Retention Analytics | Retain" },
      {
        property: "og:description",
        content: "Track monthly customer retention and cohort performance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RetentionPage,
});
