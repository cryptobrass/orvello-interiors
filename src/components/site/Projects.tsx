import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import kitchenImg from "@/assets/project-kitchen.jpg";
import bedroomImg from "@/assets/project-bedroom.jpg";
import diningImg from "@/assets/project-dining.jpg";
import bathImg from "@/assets/project-bath.jpg";
import heroImg from "@/assets/hero-living.jpg";
import { Reveal } from "./Reveal";

const PROJECTS = [
  { img: heroImg, w: 1920, h: 1088, title: "The Camden Loft", tag: "Residential", year: "2026", span: "lg:col-span-2 aspect-[16/10]" },
  { img: kitchenImg, w: 1024, h: 1280, title: "Walnut & Fern Kitchen", tag: "Kitchen", year: "2025", span: "aspect-[4/5] lg:aspect-auto" },
  { img: bathImg, w: 1024, h: 1280, title: "Garden Spa Suite", tag: "Bathroom", year: "2025", span: "aspect-[4/5]" },
  { img: diningImg, w: 1280, h: 1024, title: "Sage Dining Hall", tag: "Hospitality", year: "2024", span: "aspect-[4/5] lg:aspect-auto" },
  { img: bedroomImg, w: 1280, h: 1024, title: "Olive Retreat", tag: "Bedroom", year: "2024", span: "aspect-[4/5] lg:aspect-auto" },
];

export function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-20 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8">
          <div>
            <Reveal>
              <p className="eyebrow text-walnut">Projects</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Selected work, <span className="font-accent font-normal text-forest">thoughtfully</span> made.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <Link
              to="/contact"
              className="group inline-flex h-14 items-center gap-4 rounded-full bg-ink pl-7 pr-2 font-semibold text-ink-foreground transition-colors hover:bg-forest"
            >
              Start your project
              <span className="grid size-10 place-items-center rounded-full bg-linen text-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 120} className={p.span.includes("col-span-2") ? "sm:col-span-2" : ""}>
              <Link
                to="/contact"
                className={`group relative block h-full overflow-hidden rounded-[2rem] shadow-soft ${p.span}`}
              >
                <img
                  src={p.img}
                  alt={`${p.title} â€” ${p.tag} interior by Aura Spaces`}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-card-overlay" />
                <span className="absolute left-5 top-5 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-forest-foreground">
                  {p.tag}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-forest-foreground md:p-7">
                  <div className="min-w-0">
                    <p className="text-sm text-forest-foreground/70">{p.year}</p>
                    <h3 className="mt-1 truncate text-2xl font-semibold md:text-3xl">{p.title}</h3>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-linen text-ink transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

