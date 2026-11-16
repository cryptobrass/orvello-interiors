import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { HomeHighlights } from "@/components/site/HomeHighlights";
import { PaintingTransformations } from "@/components/site/PaintingTransformations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aura Spaces â€” Redefining the Art of Interior Living" },
      {
        name: "description",
        content:
          "Interior design, architecture and renovation studio crafting warm, timeless spaces with walnut, stone and linen.",
      },
      { property: "og:title", content: "Aura Spaces â€” Redefining the Art of Interior Living" },
      {
        property: "og:description",
        content:
          "Interior design, architecture and renovation studio crafting warm, timeless spaces with walnut, stone and linen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <PaintingTransformations />
      <HomeHighlights />
    </main>
  );
}
