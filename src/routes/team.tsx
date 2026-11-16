import { createFileRoute } from "@tanstack/react-router";
import { Team } from "@/components/site/Team";
import { PageBackButton } from "@/components/site/PageBackButton";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team | Aura Spaces" },
      {
        name: "description",
        content:
          "Get to know the designers, architects, project managers and craftspeople behind Aura Spaces' considered interiors.",
      },
      { property: "og:title", content: "Our Team | Aura Spaces" },
      {
        property: "og:description",
        content:
          "Get to know the designers, architects, project managers and craftspeople behind Aura Spaces' considered interiors.",
      },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <main>
      <PageBackButton />
      <Team />
    </main>
  );
}
