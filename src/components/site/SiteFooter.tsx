import { Instagram, Linkedin, Facebook } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NAV_LINKS } from "./nav-links";

export function SiteFooter() {
  return (
    <footer className="px-6 pb-10 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b pb-12 md:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <Link to="/" className="text-4xl font-medium tracking-tight md:text-5xl">
              Aura <span className="font-accent text-forest">Spaces</span>
            </Link>
            <p className="mt-4 max-w-sm text-muted-foreground">
              Blending contemporary style with classic comfort â€” spaces that inspire and endure.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            {[Instagram, Linkedin, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#home"
                aria-label="Social link"
                className="grid size-11 place-items-center rounded-full border transition-colors hover:bg-forest hover:text-forest-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>Â© {new Date().getFullYear()} Aura Spaces. All rights reserved.</p>
          <Link to="/" className="hover:text-foreground">Back to home â†‘</Link>
        </div>
      </div>
    </footer>
  );
}

