import { useReveal } from "@/hooks/useReveal";

const milestones = [
  { year: "2007", title: "Teaching & Academic Career", body: "Began his journey shaping young minds across institutions in Bihar — laying the foundation for a lifelong commitment to education." },
  { year: "2011", title: "Parliamentary Entry", body: "Stepped into the corridors of Parliament, working on legislative research, drafting, and policy briefings." },
  { year: "2014", title: "Secretary to Member of Parliament", body: "Served senior parliamentarians directly — managing constituency affairs, parliamentary questions, and public engagement." },
  { year: "2017", title: "Office of Union Minister", body: "Joined the office of a Union Minister, contributing to national-level governance, policy strategy, and stakeholder coordination." },
  { year: "2021", title: "Research, Leadership & New Initiatives", body: "Founded new initiatives focused on political research, youth empowerment, and digital-era public engagement." },
];

export function Timeline() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="journey" className="relative bg-background py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[var(--gold)]" />
            <span className="eyebrow">Leadership Journey</span>
            <div className="h-px w-10 bg-[var(--gold)]" />
          </div>
          <h2 className="font-display text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
            A Timeline of <span className="italic font-serif-lux text-[var(--gold)]">Service</span>
          </h2>
          <p className="mt-5 text-foreground/65">
            From classrooms to Parliament, every chapter built on the last.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/50 to-transparent lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-14">
            {milestones.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <div key={m.year} className="relative grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12">
                  {/* Dot */}
                  <div className="absolute left-4 top-6 z-10 -translate-x-1/2 lg:left-1/2">
                    <div className="h-4 w-4 rounded-full bg-[var(--gold)] ring-4 ring-background" />
                    <div className="absolute inset-0 h-4 w-4 animate-ping rounded-full bg-[var(--gold)]/40" />
                  </div>

                  <div className={`pl-12 lg:pl-0 ${left ? "lg:pr-16 lg:text-right" : "lg:col-start-2 lg:pl-16"}`}>
                    <div className="font-display text-5xl font-bold text-[var(--gold)]/90">{m.year}</div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-navy">{m.title}</h3>
                    <p className="mt-3 leading-relaxed text-foreground/70">{m.body}</p>
                  </div>
                  <div className={left ? "hidden lg:block" : "hidden lg:block lg:col-start-1 lg:row-start-1"} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
