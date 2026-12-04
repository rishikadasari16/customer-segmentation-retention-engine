import { createFileRoute } from "@tanstack/react-router";
import { CustomersPage } from "@/components/dashboard/pages";

export const Route = createFileRoute("/customers")({
  head: () => ({
    meta: [
      { title: "Customer Explorer | Retain" },
      { name: "description", content: "Search customer profiles and explore purchase behavior." },
      { property: "og:title", content: "Customer Explorer | Retain" },
      {
        property: "og:description",
        content: "Search customer profiles and explore purchase behavior.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CustomersPage,
});
