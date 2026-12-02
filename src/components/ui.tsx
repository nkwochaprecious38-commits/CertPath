import Link from "next/link";
import type { Feature } from "@/content/site";

export const Arrow = ({ size = 14 }: { size?: number }) => (<svg width={size} height={size} viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>);

export function DemoForm({ dark = false }: { dark?: boolean }) {
  return (
    <form action="/demo" className={`mx-auto flex w-full max-w-[520px] items-center rounded-pill p-1.5 ${dark ? "bg-white/10 ring-1 ring-white/30" : "bg-white shadow-sm ring-1 ring-ink/10"}`}>
      <input name="email" type="email" required placeholder="nodrama@yourcompany.com" aria-label="Work email"
        className={`min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none ${dark ? "text-white placeholder:text-white/60" : "placeholder:text-mute"}`} />
      <button className="btn btn-dark !py-3 shrink-0">Get a demo</button>
    </form>
  );
}

export function SectionTitle({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-[760px] text-center" : "max-w-[640px]"}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="text-[34px] md:text-[48px]">{title}</h2>
      {sub && <p className="mt-4 text-lg text-ink2">{sub}</p>}
    </div>
  );
}

export function FeatureGrid({ items, cols = 3, tone = "white" }: { items: Feature[]; cols?: 2 | 3 | 4; tone?: "white" | "soft" }) {
  const c = cols === 4 ? "lg:grid-cols-4" : cols === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${c}`}>
      {items.map((f, i) => (
        <div key={f.title} className={`rounded-3xl p-7 transition hover:-translate-y-1 hover:shadow-lg ${tone === "soft" ? "bg-brand-soft" : "card"}`}>
          <span className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
          <h3 className="mb-2 text-xl font-semibold">{f.title}</h3>
          <p className="text-[15px] leading-relaxed text-ink2">{f.body}</p>
        </div>))}
    </div>
  );
}

export function QuoteBlock({ text, who, role }: { text: string; who: string; role: string }) {
  return (
    <section className="container-x py-20">
      <figure className="mx-auto max-w-[900px] text-center">
        <blockquote className="display text-[28px] md:text-[40px] leading-[1.2]">“{text}”</blockquote>
        <figcaption className="mt-6 text-[15px]"><strong>{who}</strong><span className="text-mute"> · {role}</span></figcaption>
        <p className="mt-3 text-xs text-mute">Illustrative sample testimonial. Replace with a real customer quote before launch.</p>
      </figure>
    </section>
  );
}

export function FinalCta({ title = "The new standard for trust", sub = "Get a personalised demo and a plan sized to your team." }: { title?: string; sub?: string }) {
  return (
    <section className="container-x py-12">
      <div className="relative overflow-hidden rounded-[32px] bg-brand-dark px-6 py-20 text-center text-white md:py-28">
        <div className="dots absolute inset-0 opacity-20 invert" aria-hidden />
        <div className="relative">
          <h2 className="mx-auto max-w-[760px] text-[38px] md:text-[60px]">{title}</h2>
          <p className="mx-auto mt-4 max-w-[520px] text-white/75">{sub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/demo" className="btn btn-lg bg-white text-brand-dark hover:bg-brand-soft">Get a demo</Link>
            <Link href="/signup" className="btn btn-lg border border-white/40 text-white hover:bg-white/10">Start free</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** CSS-built product window used in heroes. */
export function MockWindow({ variant = "dashboard" }: { variant?: "dashboard" | "tests" | "trust" }) {
  const rows = [["MFA enforced for production", "Passing", "bg-green-500"], ["Quarterly access review", "In progress", "bg-amber-400"], ["Encryption at rest", "Passing", "bg-green-500"], ["Vulnerability scanning", "Needs work", "bg-red-400"], ["Incident response tested", "Passing", "bg-green-500"]];
  return (
    <div className="mx-auto w-full max-w-[880px] overflow-hidden rounded-t-2xl border border-white/60 bg-white/95 shadow-[0_30px_80px_-30px_rgba(38,0,72,.5)]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-ink/20" />)}
        <span className="ml-4 rounded-full bg-paper px-3 py-0.5 text-[11px] text-mute">app.certpath.example/{variant}</span>
      </div>
      <div className="grid grid-cols-[150px_1fr] text-left max-md:grid-cols-1">
        <aside className="hidden border-r border-line bg-paper p-4 text-[12.5px] text-ink2 md:block">
          {["Overview", "Frameworks", "Tests", "Evidence", "Policies", "Risks", "Vendors", "Trust Center"].map((t, i) => (
            <div key={t} className={`mb-1 rounded-lg px-3 py-2 ${i === 0 ? "bg-brand-soft font-semibold text-brand" : ""}`}>{t}</div>))}
        </aside>
        <div className="p-5 md:p-6">
          <div className="mb-5 grid grid-cols-3 gap-3">
            {[["SOC 2", "86%"], ["ISO 27001", "64%"], ["HIPAA", "41%"]].map(([n, v]) => (
              <div key={n} className="rounded-xl border border-line p-3">
                <p className="text-[11px] text-mute">{n}</p><p className="display text-3xl">{v}</p>
                <div className="mt-2 h-1.5 rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: v }} /></div>
              </div>))}
          </div>
          <div className="rounded-xl border border-line">
            {rows.map(([t, s, c]) => (
              <div key={t} className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px] last:border-0">
                <span>{t}</span><span className="flex items-center gap-2 text-ink2"><i className={`h-2 w-2 rounded-full ${c}`} />{s}</span>
              </div>))}
          </div>
        </div>
      </div>
    </div>
  );
}
