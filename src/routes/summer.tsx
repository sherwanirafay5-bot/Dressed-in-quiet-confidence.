import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/CollectionPage";

export const Route = createFileRoute("/summer")({
  head: () => ({
    meta: [
      { title: "Summer Collection — NOIR ATELIER" },
      { name: "description", content: "Linen shirts and premium cotton T-shirts for the Pakistani summer. PKR 2,000 – 8,000." },
      { property: "og:title", content: "Summer Collection — NOIR ATELIER" },
      { property: "og:description", content: "Breathable linen shirts and premium tees for men." },
    ],
  }),
  component: () => (
    <CollectionPage season="summer" title="Summer" intro="Breathable linens, resort collars and featherweight cotton — cut for long, sun-drenched days." />
  ),
});
