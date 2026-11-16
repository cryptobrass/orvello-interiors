import { Sofa, Ruler, Lamp, Hammer, Building2, Palette, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

const SERVICES = [
  { icon: Sofa, title: "Interior Design", text: "Full-home concepts, from mood and palette to every finish, fabric and fixture." },
  { icon: Building2, title: "Architecture", text: "New builds and extensions planned around light, flow and the way you live." },
  { icon: Ruler, title: "Space Planning", text: "Layouts that make every square metre work harder, without feeling crowded." },
  { icon: Hammer, title: "Renovation", text: "End-to-end project management with trusted builders and clear timelines." },
  { icon: Lamp, title: "Lighting Design", text: "Layered lighting schemes that shift naturally from morning calm to evening glow." },
  { icon: Palette, title: "Styling & Decor", text: "Art, objects and textiles curated to give each room its finishing character." },
];

export function Services() {
  return (
    <section id="services" className="bg-forest-deep py-16 text-forest-foreground sm:py-20 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8">
          <div>
            <Reveal>
              <p className="eyebrow text-bronze">Services</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Everything your space needs, <span className="font-accent font-normal text-sand">under one roof.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-forest-foreground/70">
              One dedicated team guides you from the first sketch to the final cushion.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 120}>
              <article className="group relative h-full overflow-hidden rounded-[1.5rem] border border-forest-foreground/10 bg-forest/40 p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-forest sm:rounded-[1.75rem] sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-linen text-forest-deep">
                    <s.icon className="size-6" />
                  </span>
                  <span className="text-sm text-forest-foreground/40">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold sm:mt-10 sm:text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-forest-foreground/70">{s.text}</p>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sand"
                >
                  Enquire
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

