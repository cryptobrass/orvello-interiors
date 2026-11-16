import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";

const DETAILS = [
  { icon: MapPin, label: "Studio", value: "14 Bourdillon Road, Bronx, NY" },
  { icon: Phone, label: "Phone", value: "801 555 5555" },
  { icon: Mail, label: "Email", value: "hello@aura.studio" },
  { icon: Clock, label: "Hours", value: "Mon â€“ Fri, 9am â€“ 6pm" },
];

const fieldClass =
  "w-full rounded-2xl border border-forest-foreground/15 bg-forest-foreground/5 px-5 py-4 text-forest-foreground placeholder:text-forest-foreground/45 outline-none transition-colors focus:border-bronze";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      form.reset();
      toast.success("Thank you! We'll be in touch within one working day.");
    }, 700);
  };

  return (
    <section id="contact" className="p-3 sm:p-4">
      <div className="overflow-hidden rounded-[2rem] bg-forest-deep text-forest-foreground md:rounded-[2.5rem]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:gap-14 sm:px-6 sm:py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow text-bronze">Contact Us</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Let's create your <span className="font-accent font-normal text-sand">next space.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-md text-lg text-forest-foreground/70">
                Tell us about your home or project and we'll arrange a free first consultation.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
              {DETAILS.map((d, i) => (
                <Reveal key={d.label} delay={250 + i * 80}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-forest-foreground/10 p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-linen text-forest-deep">
                      <d.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest text-forest-foreground/50">{d.label}</p>
                      <p className="mt-1 break-words font-medium">{d.value}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={150}>
            <form onSubmit={onSubmit} className="rounded-[1.5rem] bg-forest/50 p-4 sm:rounded-[2rem] sm:p-6 md:p-10">
              <div className="grid gap-4 sm:grid-cols-2">
                <input required name="name" placeholder="Full name" className={fieldClass} />
                <input required type="email" name="email" placeholder="Email address" className={fieldClass} />
                <input name="phone" placeholder="Phone number" className={fieldClass} />
                <select name="service" defaultValue="" className={fieldClass}>
                  <option value="" disabled>Service of interest</option>
                  <option>Interior Design</option>
                  <option>Architecture</option>
                  <option>Space Planning</option>
                  <option>Renovation</option>
                  <option>Lighting Design</option>
                  <option>Styling & Decor</option>
                </select>
              </div>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Tell us about your spaceâ€¦"
                className={`${fieldClass} mt-4 resize-none`}
              />
              <button
                type="submit"
                disabled={sending}
                className="group mt-6 inline-flex h-14 w-full items-center justify-between gap-4 rounded-full bg-linen pl-7 pr-2 text-base font-semibold text-ink transition-colors hover:bg-sand disabled:opacity-70 sm:w-auto"
              >
                {sending ? "Sendingâ€¦" : "Send Message"}
                <span className="grid size-10 place-items-center rounded-full bg-ink text-ink-foreground transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

