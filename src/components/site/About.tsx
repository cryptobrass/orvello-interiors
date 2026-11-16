import aboutImg from "@/assets/about-studio.jpg";
import bedroomImg from "@/assets/project-bedroom.jpg";
import { Reveal } from "./Reveal";

const STATS = [
  { value: "12+", label: "Years of craft" },
  { value: "340", label: "Spaces completed" },
  { value: "28", label: "Design awards" },
  { value: "98%", label: "Happy clients" },
];

const MARQUEE = ["Residential", "Hospitality", "Workspaces", "Bespoke Furniture", "Renovation", "Styling"];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-16 sm:py-20 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:gap-14 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="relative">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src={aboutImg}
                alt="Material samples of walnut, green marble and linen on a studio table"
                width={1024}
                height={1280}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal delay={250} className="absolute -bottom-10 -right-4 hidden w-56 sm:block md:-right-10 md:w-64">
            <div className="overflow-hidden rounded-3xl border-8 border-background shadow-lift">
              <img
                src={bedroomImg}
                alt="Bedroom with olive velvet headboard and walnut panelling"
                width={1280}
                height={1024}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={150} className="absolute -left-3 top-10 md:-left-8">
            <div className="rounded-3xl bg-forest px-6 py-5 text-forest-foreground shadow-lift">
              <p className="text-2xl font-bold">Award-winning</p>
              <p className="text-sm text-forest-foreground/75">Studio of the year, 2025</p>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="eyebrow text-walnut">About Us</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              We design rooms that feel <span className="font-accent font-normal text-forest">lived-in</span> from the very first day.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Aura Spaces is a studio of interior designers, architects and makers. We pair honest
              materials â€” walnut, stone, linen and brass â€” with careful planning to create homes and
              workplaces that age beautifully.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-2xl border bg-card p-5">
                  <p className="text-3xl font-bold text-forest">{s.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 overflow-hidden border-y bg-forest-deep py-4 text-forest-foreground sm:mt-24 sm:py-6 md:mt-36">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-12 text-3xl font-medium md:text-4xl">
              {i % 2 === 0 ? m : <span className="font-accent">{m}</span>}
              <span className="size-2 rounded-full bg-bronze" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

