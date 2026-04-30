import { useReveal } from "@/hooks/useReveal";
import { Instagram, Facebook, Twitter, ArrowUpRight } from "lucide-react";

const channels = [
  { name: "Instagram", handle: "@aloksinghofficial", reach: "240K+", label: "Followers", icon: Instagram, gradient: "from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" },
  { name: "Facebook", handle: "AlokKumarSinghOfficial", reach: "180K+", label: "Community", icon: Facebook, gradient: "from-[#1877f2] to-[#0a4ea3]" },
  { name: "X / Twitter", handle: "@aloksingh_in", reach: "95K+", label: "Followers", icon: Twitter, gradient: "from-[#1f2937] to-black" },
];

export function Media() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="relative bg-background py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[var(--gold)]" />
              <span className="eyebrow">Media & Public Presence</span>
            </div>
            <h2 className="font-display text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
              A voice that <span className="italic font-serif-lux text-[var(--gold)]">reaches</span> millions
            </h2>
          </div>
          <p className="text-foreground/70 lg:text-right">
            Engaging with citizens, students, and communities through an active digital presence — every channel, a conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {channels.map(({ name, handle, reach, label, icon: Icon, gradient }) => (
            <a
              key={name}
              href="#"
              className="group relative overflow-hidden rounded-2xl border border-border bg-white p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-2xl transition-opacity group-hover:opacity-25`} />
              <div className="flex items-start justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
                  <Icon size={20} />
                </div>
                <ArrowUpRight className="text-muted-foreground transition-all group-hover:text-navy group-hover:-translate-y-1 group-hover:translate-x-1" size={20} />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-navy">{name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{handle}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-[var(--gold)]">{reach}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
