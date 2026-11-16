import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { PageBackButton } from "@/components/site/PageBackButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Aura Spaces | Book a Consultation" },
      {
        name: "description",
        content:
          "Start a conversation with Aura Spaces about your home or project. Tell us what you have in mind and arrange an initial consultation.",
      },
      { property: "og:title", content: "Contact Aura Spaces | Book a Consultation" },
      {
        property: "og:description",
        content:
          "Start a conversation with Aura Spaces about your home or project. Tell us what you have in mind and arrange an initial consultation.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="min-h-screen">
      <PageBackButton />
      <Contact />
    </main>
  );
}
