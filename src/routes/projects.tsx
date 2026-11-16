import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/site/Projects";
import { PageBackButton } from "@/components/site/PageBackButton";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Selected Interior Design Projects | Aura Spaces" },
      {
        name: "description",
        content:
          "Discover a selection of residential and hospitality interiors by Aura Spaces, shaped by considered materials, enduring details and the people who use them.",
      },
      { property: "og:title", content: "Selected Interior Design Projects | Aura Spaces" },
      {
        property: "og:description",
        content:
          "Discover a selection of residential and hospitality interiors by Aura Spaces, shaped by considered materials, enduring details and the people who use them.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main>
      <PageBackButton />
      <Projects />
    </main>
  );
}
