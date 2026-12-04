import { createFileRoute } from "@tanstack/react-router";
import { AtRiskPage } from "@/components/dashboard/pages";

export const Route = createFileRoute("/at-risk")({
  head: () => ({
    meta: [
      { title: "At-Risk Customers | Retain" },
      { name: "description", content: "Identify and explore customers at risk of leaving." },
      { property: "og:title", content: "At-Risk Customers | Retain" },
      { property: "og:description", content: "Identify and explore customers at risk of leaving." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AtRiskPage,
});
