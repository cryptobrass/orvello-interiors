import { ArrowUpRight, House, Paintbrush, Palette, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import beforeImage from "@/assets/before and after/1_before_1.jpg";
import afterImage from "@/assets/before and after/2_after_1.jpg";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { Reveal } from "./Reveal";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Premium Finish",
    description: "Smooth, professional exterior coating.",
  },
  {
    icon: Palette,
    title: "Modern Colour Selection",
    description: "Beautifully coordinated colours.",
  },
  {
    icon: Paintbrush,
    title: "Expert Craftsmanship",
    description: "Careful preparation and detailed finishing.",
  },
  {
    icon: House,
    title: "Complete Exterior Refresh",
    description: "A renewed and attractive appearance.",
  },
];

export function PaintingTransformations() {
  return (
    <section
      className="px-4 pb-6 pt-2 sm:px-6 sm:pb-8 sm:pt-4 md:pb-10 md:pt-4"
      aria-labelledby="painting-transformations-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow text-walnut">Before &amp; after</p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              id="painting-transformations-title"
              className="mt-4 text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              From Ordinary to{" "}
              <span className="font-accent font-normal text-forest">Extraordinary</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              See how professional preparation, expert craftsmanship and the right colours can
              completely transform a property.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid items-stretch gap-5 sm:mt-14 lg:grid-cols-2 lg:gap-8">
          <Reveal className="h-full">
            <BeforeAfterSlider
              beforeImage={beforeImage}
              afterImage={afterImage}
              projectName="The refreshed family home"
            />
          </Reveal>

          <Reveal delay={140} className="h-full">
            <article className="flex h-full flex-col rounded-[1.75rem] bg-ink p-6 text-ink-foreground shadow-soft sm:rounded-[2rem] sm:p-8 lg:p-10">
              <div>
                <p className="eyebrow text-bronze">Exterior painting · Residential</p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  A fresh face for a family home
                </h3>
                <p className="mt-4 max-w-xl leading-relaxed text-ink-foreground/70">
                  A once-weathered exterior now feels welcoming and considered, with a crisp new
                  finish, beautifully balanced colours and details brought back to life.
                </p>
              </div>

              <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
                {FEATURES.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-foreground/10 text-bronze">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-semibold">{title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-ink-foreground/65">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-9 sm:pt-10">
                <div className="border-t border-ink-foreground/15 pt-7 sm:pt-8">
                  <p className="text-xl font-semibold sm:text-2xl">
                    Ready for Your Own Transformation?
                  </p>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-foreground/70 sm:text-base">
                    Let&apos;s give your property a fresh new identity. Talk to our team about your
                    next painting project.
                  </p>
                  <Link
                    to="/contact"
                    className="group mt-6 inline-flex min-h-14 w-full items-center justify-between gap-4 rounded-full bg-linen py-2 pl-6 pr-2 font-semibold text-ink transition-colors hover:bg-sand sm:w-auto sm:pl-7"
                  >
                    <span className="text-xs tracking-[0.08em] sm:text-sm">
                      REQUEST A FREE CONSULTATION
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-ink-foreground transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
