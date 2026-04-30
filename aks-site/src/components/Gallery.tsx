import { useReveal } from "@/hooks/useReveal";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const items = [
  { src: g1, label: "Public Address", span: "row-span-2" },
  { src: g2, label: "Government Engagement", span: "" },
  { src: g3, label: "Youth & Education", span: "" },
  { src: g4, label: "Community Outreach", span: "row-span-2" },
  { src: g5, label: "Parliamentary Chamber", span: "" },
  { src: g6, label: "Editorial Portrait", span: "" },
];

export function Gallery() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="gallery" className="relative bg-ivory py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[var(--gold)]" />
              <span className="eyebrow">Gallery</span>
            </div>
            <h2 className="font-display text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
              Moments of <span className="italic font-serif-lux text-[var(--gold)]">leadership</span>
            </h2>
          </div>
          <p className="max-w-md text-foreground/70">
            Glimpses from public meetings, government engagements, and quiet moments of work.
          </p>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-2xl bg-navy ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent opacity-80" />
              <figcaption className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                <span className="text-sm font-medium tracking-wide">{it.label}</span>
                <span className="h-px w-8 bg-[var(--gold)] transition-all group-hover:w-14" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
