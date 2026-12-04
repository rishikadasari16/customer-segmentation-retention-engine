import { createFileRoute } from "@tanstack/react-router";
import { SegmentationPage } from "@/components/dashboard/pages";

export const Route = createFileRoute("/segmentation")({
  head: () => ({
    meta: [
      { title: "Customer Segmentation | Retain" },
      {
        name: "description",
        content: "Explore customer segments and their revenue contributions.",
      },
      { property: "og:title", content: "Customer Segmentation | Retain" },
      {
        property: "og:description",
        content: "Explore customer segments and their revenue contributions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SegmentationPage,
});
