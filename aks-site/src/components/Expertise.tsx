import { useReveal } from "@/hooks/useReveal";
import {
  Microscope, Landmark, FileText, Building2, Megaphone,
  GraduationCap, Users, Network,
} from "lucide-react";

const items = [
  { icon: Microscope, title: "Political Research", body: "Evidence-led analysis of policy, electoral and governance patterns." },
  { icon: Landmark, title: "Governance Advisory", body: "Strategic counsel for institutions, leaders, and public bodies." },
  { icon: FileText, title: "Public Policy Strategy", body: "Drafting, advocacy and implementation roadmaps for impactful policy." },
  { icon: Building2, title: "Parliamentary Affairs", body: "Legislative drafting, parliamentary questions, and committee work." },
  { icon: Megaphone, title: "Digital Campaigns", body: "Modern, narrative-led campaigns across social and digital media." },
  { icon: GraduationCap, title: "Education Leadership", body: "Mentoring the next generation of thinkers, students and researchers." },
  { icon: Users, title: "Public Relations", body: "Engagement with media, stakeholders, and civic communities." },
  { icon: Network, title: "Team Building", body: "Building and leading high-performance, mission-driven teams." },
];

export function Expertise() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="expertise" className="relative bg-ivory py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[var(--gold)]" />
            <span className="eyebrow">Areas of Expertise</span>
            <div className="h-px w-10 bg-[var(--gold)]" />
          </div>
          <h2 className="font-display text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
            Where <span className="italic font-serif-lux text-[var(--gold)]">strategy</span> meets service
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group relative bg-white p-8 transition-all duration-500 hover:bg-navy"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-[var(--gold)]/10 text-navy transition-all group-hover:bg-[var(--gold)] group-hover:text-navy-deep">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-xl font-semibold text-navy transition-colors group-hover:text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65 transition-colors group-hover:text-white/70">
                {body}
              </p>
              <div className="mt-6 h-px w-8 bg-[var(--gold)] transition-all group-hover:w-16" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
