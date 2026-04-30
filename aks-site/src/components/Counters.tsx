import { useCountUp } from "@/hooks/useReveal";

const stats = [
  { value: 15, suffix: "+", label: "Years of Experience" },
  { value: 5000, suffix: "+", label: "Students Guided" },
  { value: 1000, suffix: "+", label: "Parliamentary Drafts & Works" },
  { value: 50, suffix: "+", label: "Awards & Recognitions" },
];

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useCountUp(value);
  return (
    <div className="group relative">
      <div className="flex items-baseline gap-1 font-display text-5xl font-bold text-[var(--gold)] sm:text-6xl">
        <span ref={ref}>0</span>
        <span>{suffix}</span>
      </div>
      <div className="mt-3 h-px w-12 bg-[var(--gold)]/40 transition-all group-hover:w-20" />
      <div className="mt-3 text-sm uppercase tracking-[0.22em] text-white/70">{label}</div>
    </div>
  );
}

export function Counters() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy py-24 text-white">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_30%_50%,oklch(0.78_0.13_85_/_0.4),transparent_60%)]" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-saffron" />
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-saffron" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-12 px-6 lg:grid-cols-4 lg:px-10">
        {stats.map((s) => (
          <Counter key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
