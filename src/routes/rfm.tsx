import { createFileRoute } from "@tanstack/react-router";
import { RfmPage } from "@/components/dashboard/pages";

export const Route = createFileRoute("/rfm")({
  head: () => ({
    meta: [
      { title: "RFM Analysis | Retain" },
      { name: "description", content: "Explore recency, frequency and monetary customer metrics." },
      { property: "og:title", content: "RFM Analysis | Retain" },
      {
        property: "og:description",
        content: "Explore recency, frequency and monetary customer metrics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RfmPage,
});
