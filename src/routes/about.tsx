import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { PageBackButton } from "@/components/site/PageBackButton";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Aura Spaces" },
      {
        name: "description",
        content:
          "Meet Aura Spaces, an interior design and architecture studio creating thoughtful, enduring homes and workplaces with honest materials.",
      },
      { property: "og:title", content: "About Us | Aura Spaces" },
      {
        property: "og:description",
        content:
          "Meet Aura Spaces, an interior design and architecture studio creating thoughtful, enduring homes and workplaces with honest materials.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <PageBackButton />
      <About />
    </main>
  );
}
