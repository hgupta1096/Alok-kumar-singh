import { useReveal } from "@/hooks/useReveal";
import { Quote } from "lucide-react";

export function Vision() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="vision" className="relative overflow-hidden bg-navy-deep py-32 text-white lg:py-40">
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_70%_30%,oklch(0.78_0.13_85_/_0.4),transparent_55%)]" />
      <div className="absolute left-0 right-0 top-0 h-[3px] stripe-tricolor opacity-70" />

      <div ref={ref} className="reveal relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--gold)]/50 bg-white/5 text-[var(--gold)] backdrop-blur">
          <Quote size={28} />
        </div>
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-[var(--gold)]" />
          <span className="eyebrow">The Vision</span>
          <div className="h-px w-10 bg-[var(--gold)]" />
        </div>
        <blockquote className="font-display text-3xl font-medium leading-snug text-white sm:text-4xl lg:text-5xl xl:text-6xl">
          “Committed to leadership, service, innovation, youth empowerment and
          meaningful <span className="italic text-shimmer font-serif-lux">nation-building</span> — through ideas, action and integrity.”
        </blockquote>
        <div className="mt-12 inline-flex flex-col items-center gap-2">
          <div className="h-px w-20 bg-[var(--gold)]" />
          <div className="font-display text-lg font-semibold tracking-wide">— Alok Kumar Singh</div>
          <div className="text-xs uppercase tracking-[0.32em] text-white/50">Founder · Public Leader</div>
        </div>
      </div>
    </section>
  );
}
