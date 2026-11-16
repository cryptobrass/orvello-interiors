import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./nav-links";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5 md:py-7",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={cn(
            "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-full px-5 py-3 transition-all duration-500 lg:grid-cols-[auto_1fr_auto] md:px-7",
            scrolled ? "bg-forest-deep/90 shadow-lift backdrop-blur-xl" : "bg-transparent",
          )}
        >
          <a href="#home" className="min-w-0 truncate text-2xl font-medium tracking-tight text-forest-foreground">
            Aura <span className="font-accent">Spaces</span>
          </a>

          <ul className="hidden items-center justify-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={cn(
                    "relative px-4 py-2 text-[15px] font-medium text-forest-foreground/75 transition-colors hover:text-forest-foreground",
                    active === l.id && "text-forest-foreground",
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-forest-foreground transition-transform duration-500",
                      active === l.id ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-linen px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sand sm:inline-flex"
            >
              Book a Consultation <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-full glass text-forest-foreground lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <div
          className={cn(
            "overflow-hidden rounded-3xl bg-forest-deep/95 backdrop-blur-xl transition-all duration-500 lg:hidden",
            open ? "mt-3 max-h-[480px] opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <ul className="flex flex-col p-4">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-forest-foreground/80",
                    active === l.id && "bg-forest text-forest-foreground",
                  )}
                >
                  {l.label}
                  <ArrowUpRight className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

