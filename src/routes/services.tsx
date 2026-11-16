import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/site/Services";
import { PageBackButton } from "@/components/site/PageBackButton";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Interior Design Services | Aura Spaces" },
      {
        name: "description",
        content:
          "Explore Aura Spaces' interior design, architecture, space planning, renovation, lighting and styling services, delivered by one dedicated team.",
      },
      { property: "og:title", content: "Interior Design Services | Aura Spaces" },
      {
        property: "og:description",
        content:
          "Explore Aura Spaces' interior design, architecture, space planning, renovation, lighting and styling services, delivered by one dedicated team.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main>
      <PageBackButton />
      <Services />
    </main>
  );
}
