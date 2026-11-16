import { Instagram, Linkedin } from "lucide-react";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";
import { Reveal } from "./Reveal";

const TEAM = [
  { img: t1, name: "Jan Smith", role: "Founder & Creative Director" },
  { img: t2, name: "Bill Carlton", role: "Lead Architect" },
  { img: t3, name: "Olivia White", role: "Project Manager" },
  { img: t4, name: "Matthew Dave", role: "Master Craftsman" },
];

export function Team() {
  return (
    <section id="team" className="bg-secondary py-16 sm:py-20 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow text-walnut">Our Team</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              The people behind <span className="font-accent font-normal text-forest">every detail.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 text-base text-muted-foreground sm:mt-6 sm:text-lg">
              Designers, architects and makers who listen first and sketch second.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 120}>
              <article className="group">
                <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
                  <img
                    src={m.img}
                    alt={`Portrait of ${m.name}, ${m.role}`}
                    width={768}
                    height={960}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-card-overlay opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute bottom-5 left-5 flex translate-y-4 gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <a href="#team" aria-label={`${m.name} on LinkedIn`} className="grid size-10 place-items-center rounded-full bg-linen text-ink">
                      <Linkedin className="size-4" />
                    </a>
                    <a href="#team" aria-label={`${m.name} on Instagram`} className="grid size-10 place-items-center rounded-full bg-linen text-ink">
                      <Instagram className="size-4" />
                    </a>
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold sm:mt-5 sm:text-xl">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

