import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Projects } from "@/components/site/Projects";
import { Team } from "@/components/site/Team";
import { Contact } from "@/components/site/Contact";
import { SiteFooter } from "@/components/site/SiteFooter";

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
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Team />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

