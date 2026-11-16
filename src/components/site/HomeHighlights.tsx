import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import aboutImage from "@/assets/about-studio.jpg";
import bedroomImage from "@/assets/project-bedroom.jpg";
import gallery1 from "@/assets/gallery/1.jpg";
import gallery2 from "@/assets/gallery/2.jpg";
import gallery3 from "@/assets/gallery/3.jpg";
import gallery4 from "@/assets/gallery/4.jpg";
import gallery5 from "@/assets/gallery/5.jpg";
import gallery6 from "@/assets/gallery/6.jpg";
import gallery7 from "@/assets/gallery/7.jpg";
import gallery8 from "@/assets/gallery/8.jpg";
import gallery9 from "@/assets/gallery/9.jpg";
import gallery10 from "@/assets/gallery/10.jpg";
import gallery11 from "@/assets/gallery/11.jpg";
import gallery12 from "@/assets/gallery/12.jpg";
import { Reveal } from "./Reveal";

const GALLERY_IMAGES = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,
  gallery10,
  gallery11,
  gallery12,
];

const FEATURE_CARDS = [
  {
    image: aboutImage,
    alt: "Material samples arranged in the design studio",
    eyebrow: "Our studio",
    title: "Considered design, made personal.",
    to: "/about",
  },
  {
    image: bedroomImage,
    alt: "A serene bedroom finished in warm, natural materials",
    eyebrow: "Selected work",
    title: "Spaces made for living well.",
    to: "/projects",
  },
] as const;

export function HomeHighlights() {
  return (
    <section
      className="px-3 pb-12 pt-2 sm:px-4 sm:pb-16 sm:pt-3 md:pt-4 lg:pb-24"
      aria-label="Explore Aura Spaces"
    >
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">
        {FEATURE_CARDS.map((card, index) => (
          <Reveal key={card.eyebrow} delay={index * 100} className="h-full min-w-0">
            <Link
              to={card.to}
              className="group relative block h-[24rem] w-full min-w-0 overflow-hidden rounded-[1.75rem] shadow-soft sm:h-[28rem] lg:h-[32rem] lg:rounded-[2rem]"
            >
              <img
                src={card.image}
                alt={card.alt}
                width={1024}
                height={1280}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-card-overlay" />
              <span className="absolute left-5 top-5 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-forest-foreground">
                {card.eyebrow}
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-forest-foreground sm:p-6">
                <h2 className="max-w-xs text-xl font-semibold leading-tight sm:text-2xl lg:text-3xl">
                  {card.title}
                </h2>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-linen text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}

        <Reveal delay={200} className="h-full min-w-0 md:col-span-2 lg:col-span-1">
          <Link
            to="/projects"
            aria-label="Explore the moving interior design gallery and selected projects"
            className="group relative flex h-[24rem] w-full min-w-0 flex-col overflow-hidden rounded-[1.75rem] bg-forest-deep text-forest-foreground shadow-soft sm:h-[28rem] lg:h-[32rem] lg:rounded-[2rem]"
          >
            <div className="relative z-10 flex items-start justify-between gap-4 px-5 pb-0 pt-5 sm:px-6 sm:pt-6">
              <div>
                <p className="eyebrow text-bronze">A closer look</p>
                <h2 className="mt-2 text-xl font-semibold leading-tight sm:text-2xl lg:text-3xl">
                  Spaces in motion.
                </h2>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-linen text-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-4 overflow-hidden sm:bottom-5">
              <div className="flex w-max animate-gallery-scroll gap-3">
                {[...GALLERY_IMAGES, ...GALLERY_IMAGES].map((image, index) => (
                  <img
                    key={`${index}-${image}`}
                    src={image}
                    alt=""
                    aria-hidden="true"
                    width={240}
                    height={180}
                    loading="lazy"
                    className="h-[16rem] w-[12rem] rounded-xl object-cover sm:h-[18rem] sm:w-[14rem] lg:h-[22rem] lg:w-[17rem]"
                  />
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-forest-deep to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-forest-deep to-transparent" />
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
