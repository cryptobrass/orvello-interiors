import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-living.jpg";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="home" className="relative p-2 sm:p-4">
      <div className="relative h-[calc(100svh-1rem)] min-h-[34rem] overflow-hidden rounded-[1.75rem] md:h-[calc(100vh-2rem)] md:min-h-[640px] md:rounded-[2.5rem]">
        <img
          src={heroImg}
          alt="Double-height living room with forest green walls, walnut staircase and a linen sofa"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-hero-overlay" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-10 pt-24 text-center text-forest-foreground sm:px-6 sm:pb-24 sm:pt-36">
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-forest-foreground/90">
              <span className="size-1.5 rounded-full bg-bronze" /> Interiors & Architecture
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.02] tracking-tight sm:mt-7 sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              Redefining the Art of <span className="font-accent font-normal text-sand">Interior</span> Living
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-forest-foreground/85 sm:mt-6 sm:text-base md:text-lg">
              Blending contemporary style with classic comfort. We create spaces that inspire, endure,
              and feel unmistakably yours.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-7 flex w-full max-w-[18rem] flex-col items-stretch justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center">
              <Link
                to="/projects"
                className="group inline-flex h-14 items-center justify-between gap-4 rounded-full bg-linen pl-7 pr-2 text-base font-semibold text-ink shadow-lift transition-all hover:bg-sand sm:justify-center"
              >
                Explore More
                <span className="grid size-10 place-items-center rounded-full bg-ink text-ink-foreground transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
              <Link
                to="/services"
                className="inline-flex h-14 items-center justify-center rounded-full glass px-7 text-base font-medium text-forest-foreground transition-colors hover:bg-linen/20"
              >
                Our Services
              </Link>
            </div>
          </Reveal>
        </div>

        <Link
          to="/about"
          aria-label="Go to About Us"
          className="absolute bottom-6 left-6 z-10 hidden items-center gap-3 text-sm text-forest-foreground/80 md:flex md:bottom-8 md:left-10"
        >
          <span className="grid size-11 place-items-center rounded-full glass">
            <ArrowDown className="size-4 animate-bounce" />
          </span>
          Discover our studio
        </Link>

        <Link
          to="/contact"
          className="group absolute bottom-5 right-5 z-10 hidden md:inline-flex items-center gap-4 rounded-full bg-ink px-6 py-4 text-lg font-medium text-ink-foreground shadow-lift transition-colors hover:bg-forest md:bottom-8 md:right-8 md:px-8 md:text-xl"
        >
          Contact Us
          <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
        </Link>
      </div>
    </section>
  );
}

