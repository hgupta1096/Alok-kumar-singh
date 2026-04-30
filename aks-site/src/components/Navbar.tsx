import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#expertise", label: "Expertise" },
  { href: "#vision", label: "Vision" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-light shadow-card" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="/" className="flex items-center gap-3 group">
          <div className={`flex h-11 w-11 items-center justify-center rounded-full border ${scrolled ? "border-navy/30 bg-navy text-[var(--gold)]" : "border-[var(--gold)]/60 bg-white/10 text-[var(--gold)] backdrop-blur"} font-display text-base font-bold tracking-widest transition-all`}>
            AKS
          </div>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className={`font-display text-base font-semibold ${scrolled ? "text-navy" : "text-white"}`}>Alok Kumar Singh</span>
            <span className={`text-[10px] uppercase tracking-[0.28em] ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>Office of the Leader</span>
          </div>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative text-sm font-medium tracking-wide transition-colors ${
                scrolled ? "text-foreground/80 hover:text-navy" : "text-white/85 hover:text-white"
              } after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[var(--gold)] after:transition-all hover:after:w-full`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[var(--gold)] bg-[var(--gold)]/10 px-5 py-2 text-sm font-semibold text-[var(--gold)] transition-all hover:bg-[var(--gold)] hover:text-[var(--navy-deep)]"
        >
          Contact Office
        </a>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden rounded-md p-2 ${scrolled ? "text-navy" : "text-white"}`}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass-light border-t border-border">
          <div className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-sm font-medium text-foreground/85"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
            >
              Contact Office
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
