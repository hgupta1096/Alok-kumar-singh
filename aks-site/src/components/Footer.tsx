import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div className="absolute left-0 right-0 top-0 h-[3px] stripe-tricolor" />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--gold)] bg-white/5 font-display text-lg font-bold tracking-widest text-[var(--gold)]">
                AKS
              </div>
              <div>
                <div className="font-display text-xl font-semibold">Alok Kumar Singh</div>
                <div className="text-xs uppercase tracking-[0.28em] text-white/50">Office of the Leader</div>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65">
              Political strategist, governance advisor, and public leader committed to
              ideas, integrity and meaningful service to the nation.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">Explore</div>
            <ul className="mt-5 space-y-2.5 text-sm">
              {["About", "Journey", "Expertise", "Vision", "Gallery", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="text-white/70 transition hover:text-[var(--gold)]">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">Office</div>
            <p className="mt-5 text-sm text-white/70">North Avenue, New Delhi — 110001</p>
            <p className="mt-1 text-sm text-white/70">office@aloksinghofficial.in</p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row">
          <div>© {new Date().getFullYear()} Alok Kumar Singh. All rights reserved.</div>
          <div className="uppercase tracking-[0.28em]">Service · Integrity · Nation</div>
        </div>
      </div>
    </footer>
  );
}
