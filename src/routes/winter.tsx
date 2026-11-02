import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/CollectionPage";

export const Route = createFileRoute("/winter")({
  head: () => ({
    meta: [
      { title: "Winter Collection — NOIR ATELIER" },
      { name: "description", content: "Wool overshirts, corduroy and merino knits for men. PKR 2,000 – 8,000." },
      { property: "og:title", content: "Winter Collection — NOIR ATELIER" },
      { property: "og:description", content: "Rich textures and warm layers for the season." },
    ],
  }),
  component: () => (
    <CollectionPage season="winter" title="Winter" intro="Brushed wool, fine-wale corduroy and merino — rich textures built to layer through the cold." />
  ),
});
