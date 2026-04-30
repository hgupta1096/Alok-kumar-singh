import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter, Send } from "lucide-react";

export function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    (e.currentTarget as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="relative bg-ivory py-28 lg:py-36">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[var(--gold)]" />
            <span className="eyebrow">Contact Office</span>
            <div className="h-px w-10 bg-[var(--gold)]" />
          </div>
          <h2 className="font-display text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
            Write to the <span className="italic font-serif-lux text-[var(--gold)]">Office</span>
          </h2>
          <p className="mt-4 text-foreground/70">
            For appointments, media engagements, partnerships and public correspondence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Info */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-gradient-navy p-8 text-white shadow-elegant sm:p-10">
              <h3 className="font-display text-2xl font-semibold">Office Details</h3>
              <div className="mt-1 h-px w-12 bg-[var(--gold)]" />

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-white/5 text-[var(--gold)]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/60">Office Address</div>
                    <div className="mt-1 leading-relaxed">North Avenue,<br />New Delhi — 110001, India</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-white/5 text-[var(--gold)]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/60">Email</div>
                    <div className="mt-1">office@aloksinghofficial.in</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-white/5 text-[var(--gold)]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/60">Phone</div>
                    <div className="mt-1">+91 11 0000 0000</div>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <div className="text-xs uppercase tracking-[0.22em] text-white/60">Follow</div>
                <div className="mt-4 flex gap-3">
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
          </div>

          {/* Form */}
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-border bg-white p-8 shadow-card sm:p-10 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Full Name" name="name" required />
              <Field label="Email Address" name="email" type="email" required />
              <Field label="Phone" name="phone" />
              <Field label="Subject" name="subject" required />
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/20"
                placeholder="Write your message…"
              />
            </div>
            <button
              type="submit"
              className="mt-6 group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-elegant transition-all hover:bg-navy-deep"
            >
              {submitted ? "Message Sent ✓" : "Send Message"}
              <Send size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.22em] text-muted-foreground">
        {label} {required && <span className="text-[var(--gold)]">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/20"
      />
    </div>
  );
}
