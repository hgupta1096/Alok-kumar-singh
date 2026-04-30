import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Alok brings rare clarity to political strategy — disciplined, data-led, and deeply rooted in service. A trusted advisor in every sense.",
    name: "Dr. R. Sharma",
    role: "Senior Policy Researcher, New Delhi",
  },
  {
    quote: "Few young leaders combine institutional understanding with a genuine connection to people. Alok is one of them.",
    name: "Hon'ble V. Mishra",
    role: "Former Member of Parliament",
  },
  {
    quote: "His mentorship has shaped a generation of students who now contribute to public life. A teacher first, a strategist always.",
    name: "Anjali Verma",
    role: "Public Policy Fellow",
  },
  {
    quote: "Whether drafting a parliamentary question or building a campaign, Alok works with the precision of a craftsman.",
    name: "K. Iyer",
    role: "Communications Director",
  },
];

export function Testimonials() {
  const ref = useReveal<HTMLDivElement>();
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1) % testimonials.length);
  const prev = () => setI((v) => (v - 1 + testimonials.length) % testimonials.length);
  useEffect(() => {
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[i];

  return (
    <section className="relative overflow-hidden bg-background py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-5xl px-6 text-center lg:px-10">
        <div className="mb-4 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-[var(--gold)]" />
          <span className="eyebrow">Testimonials</span>
          <div className="h-px w-10 bg-[var(--gold)]" />
        </div>
        <h2 className="font-display text-4xl font-bold text-navy sm:text-5xl">
          Voices of <span className="italic font-serif-lux text-[var(--gold)]">trust</span>
        </h2>

        <div className="relative mt-14 rounded-3xl border border-border bg-white p-10 shadow-elegant sm:p-14">
          <Quote className="mx-auto mb-6 text-[var(--gold)]" size={36} />
          <p className="font-serif-lux text-2xl italic leading-relaxed text-foreground/85 sm:text-3xl">
            “{t.quote}”
          </p>
          <div className="mt-8">
            <div className="font-display text-lg font-semibold text-navy">{t.name}</div>
            <div className="text-xs uppercase tracking-[0.28em] text-muted-foreground">{t.role}</div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-navy transition hover:bg-navy hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Go to ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-[var(--gold)]" : "w-2 bg-border"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-navy transition hover:bg-navy hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
