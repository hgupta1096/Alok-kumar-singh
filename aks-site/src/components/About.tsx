import { useReveal } from "@/hooks/useReveal";
import { Briefcase, GraduationCap, Languages, MapPin, BookOpen, Award } from "lucide-react";

export function About() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="relative bg-ivory py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-10 bg-[var(--gold)]" />
            <span className="eyebrow">The Story</span>
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">
            From Bihar roots to the<br />
            <span className="italic font-serif-lux text-[var(--gold)]">corridors of Delhi.</span>
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/75">
            <p>
              A young achiever who entered parliamentary work early, Alok Kumar Singh
              has spent over fifteen years close to India's institutions of power —
              advising leaders, drafting policy, and building bridges between government
              and the citizens it serves.
            </p>
            <p>
              From classrooms in Bihar to senior roles within the Office of a Union
              Minister and the chambers of Parliament, his journey is a quiet masterclass
              in governance, research, public engagement, and institution building.
            </p>
            <p>
              Today, as a strategist and founder, he is shaping the next generation of
              political thought leadership — guided by a single principle: <em className="font-serif-lux text-navy">service before self.</em>
            </p>
          </div>
        </div>

        {/* Profile card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl bg-white p-8 shadow-elegant">
            <div className="absolute -top-3 left-8 right-8 h-[2px] bg-gradient-gold" />
            <h3 className="font-display text-2xl font-semibold text-navy">Profile Card</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Official Briefing
            </p>
            <div className="mt-7 grid grid-cols-1 gap-5">
              {[
                { icon: MapPin, label: "Location", value: "New Delhi, India" },
                { icon: GraduationCap, label: "Education", value: "MCA" },
                { icon: BookOpen, label: "Research", value: "PhD in Computer Science (Pursuing)" },
                { icon: Languages, label: "Languages", value: "Hindi · English" },
                { icon: Briefcase, label: "Experience", value: "15+ Years" },
                { icon: Award, label: "Recognitions", value: "50+ Awards" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 border-b border-border/60 pb-4 last:border-0 last:pb-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{label}</div>
                    <div className="mt-0.5 font-medium text-foreground">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
