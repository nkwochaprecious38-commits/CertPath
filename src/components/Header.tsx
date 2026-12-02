"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { nav, solutions, frameworks } from "@/content/site";

const Chevron = () => (<svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="ml-1"><path d="M2 3.5 5 6.5 8 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Arrow = () => (<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>);

type Item = { href: string; title: string; desc: string };
const MENUS: Record<string, { cols: { label: string; items: Item[] }[] }> = {
  Platform: { cols: [
    { label: "Products", items: nav.platform.map((p) => ({ href: `/products/${p.slug}`, title: p.name, desc: p.tagline })) },
    { label: "Platform", items: [
      { href: "/products/trust-management-platform", title: "CertPath Platform", desc: "Build and prove trust from a single, unified platform." },
      { href: "/integrations", title: "Integrations", desc: "Automatically pull data from 400+ tools." },
      { href: "/products/api", title: "CertPath API", desc: "Build custom integrations and workflows." },
    ] },
  ] },
  Solutions: { cols: [
    { label: "Size", items: solutions.slice(0, 3).map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, desc: s.tagline })) },
    { label: "Industry", items: solutions.slice(3, 6).map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, desc: s.tagline })) },
    { label: "Frameworks", items: [...frameworks.slice(0, 8).map((f) => ({ href: `/products/${f.slug}`, title: f.name, desc: f.tagline })), { href: "/frameworks", title: "All frameworks", desc: "Browse every supported standard." }] },
    { label: "Find a partner", items: [
      { href: "/partners/find-a-partner", title: "Service provider directory", desc: "Discover world-class service providers." },
      { href: "/partners/find-a-partner", title: "Auditor directory", desc: "Connect with top compliance auditors." },
      { href: "/solutions/aws", title: "AWS", desc: "Continuous compliance for teams building with AWS" },
    ] },
  ] },
  Partners: { cols: [{ label: "Partners", items: [
    { href: "/partners/partner-program", title: "Partner program overview", desc: "Set yourself apart with CertPath." },
    { href: "/partners/service-providers", title: "Service providers", desc: "Build, scale and grow your business." },
    { href: "/partners/auditors", title: "Auditors", desc: "Elevate your clients' experiences." },
  ] }] },
  Resources: { cols: [
    { label: "Customers", items: [{ href: "/customers", title: "Customer stories", desc: "Hear from teams who trust CertPath" }] },
    { label: "Company", items: [
      { href: "/company/about", title: "About", desc: "Learn more about CertPath." },
      { href: "/company/security", title: "Security", desc: "Understand our security strategy." },
      { href: "/company/press", title: "Press", desc: "Latest news and releases." },
      { href: "/company/careers", title: "Careers", desc: "Join our team!" },
    ] },
    { label: "All resources", items: [
      { href: "/resources", title: "All resources", desc: "Find all security and compliance content." },
      { href: "/resources#blog", title: "Blog", desc: "Security trends and thought leadership." },
      { href: "/resources#guides", title: "Guides and reports", desc: "Ebooks, checklists and playbooks." },
      { href: "/resources#events", title: "Events", desc: "On-demand webinars and videos." },
      { href: "/whats-new", title: "Product updates", desc: "See what's new across the platform." },
    ] },
  ] },
};

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mAcc, setMAcc] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; }, [mobile]);
  const enter = (k: string) => { clearTimeout(timer.current); setOpen(k); };
  const leave = () => { timer.current = setTimeout(() => setOpen(null), 120); };

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur" onMouseLeave={leave}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo height={32} />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {Object.keys(MENUS).map((k) => (
            <button key={k} onMouseEnter={() => enter(k)} onFocus={() => enter(k)} onClick={() => setOpen(open === k ? null : k)}
              aria-expanded={open === k} className="flex items-center rounded-pill px-3.5 py-2 text-[15px] font-medium hover:bg-ink/5">{k}<Chevron /></button>
          ))}
          <Link href="/pricing" className="rounded-pill px-3.5 py-2 text-[15px] font-medium hover:bg-ink/5" onMouseEnter={() => setOpen(null)}>Plans</Link>
        </nav>
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link href="/login" className="btn btn-ghost !py-2">Log in</Link>
          <Link href="/demo" className="btn btn-primary group !py-1.5 !pr-1.5">Get a demo
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/90 text-brand"><Arrow /></span></Link>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 lg:hidden" aria-label="Menu" onClick={() => setMobile(true)}>
          <svg width="18" height="18" viewBox="0 0 18 18"><path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-[72px] hidden px-4 lg:block" onMouseEnter={() => enter(open)}>
          <div className="container-x rise !px-0">
            <div className="grid gap-8 rounded-3xl border border-line bg-white p-8 shadow-[0_24px_60px_-20px_rgba(38,0,72,.25)]"
              style={{ gridTemplateColumns: `repeat(${MENUS[open].cols.length}, minmax(0,1fr))` }}>
              {MENUS[open].cols.map((c) => (
                <div key={c.label}>
                  <p className="eyebrow mb-3 text-mute">{c.label}</p>
                  <ul className="space-y-1">
                    {c.items.map((i) => (
                      <li key={i.href + i.title}>
                        <Link href={i.href} onClick={() => setOpen(null)} className="block rounded-xl px-3 py-2 hover:bg-brand-soft">
                          <span className="block text-[15px] font-semibold">{i.title}</span>
                          <span className="block text-[13px] leading-snug text-mute">{i.desc}</span>
                        </Link>
                      </li>))}
                  </ul>
                </div>))}
            </div>
          </div>
        </div>
      )}

      {mobile && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-paper lg:hidden">
          <div className="container-x flex h-[72px] items-center justify-between">
            <Logo height={30} />
            <button className="grid h-10 w-10 place-items-center rounded-full border border-ink/20" aria-label="Close menu" onClick={() => setMobile(false)}>
              <svg width="16" height="16" viewBox="0 0 16 16"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
          </div>
          <div className="container-x pb-10">
            {Object.entries(MENUS).map(([k, m]) => (
              <div key={k} className="border-b border-line">
                <button className="flex w-full items-center justify-between py-4 text-lg font-medium" onClick={() => setMAcc(mAcc === k ? null : k)} aria-expanded={mAcc === k}>
                  {k}<span className={`transition ${mAcc === k ? "rotate-180" : ""}`}><Chevron /></span></button>
                {mAcc === k && (
                  <div className="pb-4">
                    {m.cols.map((c) => (
                      <div key={c.label} className="mb-3">
                        <p className="eyebrow mb-1 text-mute">{c.label}</p>
                        {c.items.map((i) => (<Link key={i.href + i.title} href={i.href} onClick={() => setMobile(false)} className="block py-1.5 text-[15px]">{i.title}</Link>))}
                      </div>))}
                  </div>)}
              </div>))}
            <Link href="/pricing" onClick={() => setMobile(false)} className="block border-b border-line py-4 text-lg font-medium">Plans</Link>
            <div className="mt-6 flex gap-3">
              <Link href="/login" onClick={() => setMobile(false)} className="btn btn-ghost flex-1">Log in</Link>
              <Link href="/demo" onClick={() => setMobile(false)} className="btn btn-primary flex-1">Get a demo</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
