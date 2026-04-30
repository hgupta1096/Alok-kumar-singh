import heroBg from "@/assets/hero-bg.jpg";
import portrait from "@/assets/portrait.jpg";
import { ArrowRight, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-navy-deep text-white">
      {/* Background image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      {/* Subtle gold lines */}
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,oklch(0.78_0.13_85_/_0.08)_1px,transparent_1px)] [background-size:80px_80px]" />
      {/* Tricolor strip */}
      <div className="absolute left-0 right-0 top-0 h-[3px] stripe-tricolor" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 pt-36 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7 max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-12 bg-[var(--gold)]" />
            <span className="eyebrow !text-[var(--gold-soft)]">Office of Alok Kumar Singh</span>
          </div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl xl:text-[88px]">
            Alok Kumar <span className="text-shimmer">Singh</span>
          </h1>
          <p className="mt-6 font-serif-lux text-xl italic text-white/85 sm:text-2xl">
            Political Strategist <span className="text-[var(--gold)]">·</span> Governance Advisor <span className="text-[var(--gold)]">·</span> Founder <span className="text-[var(--gold)]">·</span> Public Leader
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            15+ years of experience in parliamentary affairs, leadership strategy,
            public policy, social impact and nation-building — committed to ideas,
            integrity, and meaningful service.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#journey"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-[var(--navy-deep)] shadow-gold transition-transform hover:-translate-y-0.5"
            >
              View Journey
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              Contact Office
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 text-xs uppercase tracking-[0.3em] text-white/50">
            <MapPin size={14} className="text-[var(--gold)]" />
            New Delhi, India
            <span className="h-3 w-px bg-white/20" />
            Est. 2007
          </div>
        </div>

        {/* Portrait */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute -inset-2 rounded-[2rem] bg-gradient-gold opacity-30 blur-2xl" />
            <div className="absolute -inset-1 rounded-[1.5rem] border border-[var(--gold)]/40" />
            <div className="absolute -right-4 -top-4 h-24 w-24 border-t-2 border-r-2 border-[var(--gold)]" />
            <div className="absolute -bottom-4 -left-4 h-24 w-24 border-b-2 border-l-2 border-[var(--gold)]" />
            <img
              src={portrait}
              alt="Alok Kumar Singh — Political Strategist and Public Leader"
              width={1024}
              height={1280}
              className="relative h-full w-full rounded-[1.25rem] object-cover shadow-elegant"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-white/40">
        Scroll to explore
      </div>
    </section>
  );
}
