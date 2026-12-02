import Link from "next/link";
import { DemoForm, SectionTitle, FinalCta, MockWindow, Arrow } from "@/components/ui";
import { frameworks, solutions } from "@/content/site";

const all = [
  ["Compliance", "Get and stay compliant with automation, continuous monitoring and the CertPath Agent.", "/products/automated-compliance"],
  ["Risk", "See and manage risk in one place, linked to the controls that treat it.", "/products/risk"],
  ["Third Party Risk", "Stay on top of vendor risk with an Agent that reads security documents for you.", "/products/third-party-risk-management"],
  ["AI Governance", "Govern AI as fast as you adopt it.", "/products/ai-governance"],
  ["Trust Center", "Showcase your security posture in real time.", "/products/trust-center"],
  ["Customer Commitments", "Never miss a promise you made to your customers.", "/products/customer-commitments"],
];
const stats = ["Retire the compliance spreadsheets", "Reclaim thousands of hours a year", "Shorten deal cycles", "Automate most questionnaires", "Cut audit costs"];
const brands = ["Northlane", "ORBITAL", "Snowdrift", "Claymore", "Lumio", "Samarkand", "Icelantic", "replica", "Harborline", "Duoline", "Synthera", "Calmwater"];
const fwTop = ["soc-2", "iso-27001", "hipaa", "gdpr", "nist-ai-risk-management-framework", "iso-42001", "hitrust", "fedramp"].map((s) => frameworks.find((f) => f.slug === s)!);
const proof = [
  ["CertPath paid dividends for us within the first week.", "Director, Integrated Assurance Office", "/customers"],
  ["It helped us unblock our sales cycle for security questionnaires in a scalable, sustainable way.", "Director of Customer Assurance", "/customers"],
  ["The biggest win is the perception change that security is a business enabler.", "CIO & CISO", "/customers"],
  ["Things were kept in spreadsheets and in people's heads. That is no longer true.", "CISO", "/customers"],
];

export default function Home() {
  return (
    <>
      <section className="px-3 md:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-brand-hero">
          <div className="dots absolute inset-0 opacity-60 mix-blend-soft-light" aria-hidden />
          <Link href="/whats-new" className="relative flex items-center justify-center gap-3 bg-white/20 px-4 py-3 text-sm font-medium backdrop-blur">
            <span aria-hidden>🚀</span> See what&apos;s new in the 2026 platform release. <span className="inline-flex items-center gap-1 underline-offset-2 hover:underline">Learn more <Arrow /></span>
          </Link>
          <div className="relative px-5 pt-16 text-center md:pt-20">
            <h1 className="rise mx-auto max-w-[820px] text-[44px] md:text-[64px]">Get your compliance together</h1>
            <p className="rise mx-auto mt-5 max-w-[540px] text-lg" style={{ animationDelay: ".08s" }}>SOC 2, ISO 27001, HIPAA and 35+ frameworks, automated with AI and continuously monitored.</p>
            <div className="rise mt-8" style={{ animationDelay: ".16s" }}><DemoForm /></div>
            <div className="rise mt-14 md:mt-20" style={{ animationDelay: ".24s" }}><MockWindow /></div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 text-center">
        <p className="eyebrow">Built for teams from startup to enterprise</p>
        <div className="mx-auto mt-10 grid max-w-[1100px] grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((b) => (<span key={b} className="display text-[22px] tracking-tight text-ink/70">{b}</span>))}
        </div>
        <p className="mt-3 text-xs text-mute">Sample wordmarks shown for layout. Replace with real customer logos once you have permission.</p>
        <ul className="mx-auto mt-12 grid max-w-[1100px] gap-4 text-sm font-medium sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((s) => (<li key={s} className="rounded-2xl border border-line bg-white px-4 py-4">{s}</li>))}
        </ul>
      </section>

      <section className="container-x py-16">
        <SectionTitle title="It's all here" sub="Compliance, risk and proof. All in one trust platform." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {all.map(([t, d, h]) => (
            <Link key={t} href={h} className="group card relative overflow-hidden p-8 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-10 h-28 rounded-2xl bg-brand-soft p-4"><div className="h-2 w-2/3 rounded-full bg-brand/30" /><div className="mt-3 h-2 w-1/2 rounded-full bg-brand/20" /><div className="mt-3 h-8 w-full rounded-lg bg-white/80" /></div>
              <h3 className="display text-[28px]">{t}</h3><p className="mt-2 text-ink2">{d}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Explore <Arrow /></span>
            </Link>))}
        </div>
      </section>

      <section className="px-3 py-16 md:px-4">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 overflow-hidden rounded-[32px] bg-brand-dark p-8 text-white md:grid-cols-2 md:p-14">
          <div>
            <h2 className="text-[38px] md:text-[54px]">The CertPath Agent: <span className="text-brand-hero">your 24/7 GRC engineer</span></h2>
            <p className="mt-5 max-w-[480px] text-white/80">The Agent is everywhere you need it to be: drafting policies, completing questionnaires, calling out issues and generally making you wonder what you did before it existed.</p>
            <Link href="/products/ai" className="btn mt-7 bg-white text-brand-dark hover:bg-brand-soft">Learn more <Arrow /></Link>
          </div>
          <div className="space-y-3">
            {[["Draft", "Information Security Policy v1 generated from your stack"], ["Answer", "34 of 40 questionnaire items drafted, 6 need review"], ["Alert", "S3 bucket without encryption detected in prod-eu"]].map(([k, v]) => (
              <div key={k} className="flex gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15"><span className="rounded-full bg-brand-hero px-3 py-1 text-xs font-semibold text-brand-deep h-fit">{k}</span><p className="text-sm">{v}</p></div>))}
          </div>
        </div>
      </section>

      <section className="container-x py-12 text-center">
        <blockquote className="display mx-auto max-w-[900px] text-[28px] leading-snug md:text-[40px]">“It helped us unblock our sales cycle for security questionnaires in a scalable, sustainable way.”</blockquote>
        <p className="mt-4 text-sm"><strong>Megan S.</strong> <span className="text-mute">· Director of Customer Assurance (illustrative)</span></p>
      </section>

      <section className="container-x py-16">
        <SectionTitle eyebrow="GET COMPLIANT" title="All the frameworks you need" />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {fwTop.map((f) => (
            <Link key={f.slug} href={`/products/${f.slug}`} className="card p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg">
              <h3 className="display text-2xl">{f.name}</h3><p className="mt-1 text-sm text-ink2">{f.tagline}</p>
            </Link>))}
        </div>
        <div className="mt-8 text-center"><Link href="/frameworks" className="btn btn-ghost">Explore all frameworks <Arrow /></Link></div>
      </section>

      <section className="container-x py-16">
        <SectionTitle title="Built for you" sub="Whether you're managing a complex program or just getting started." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {solutions.slice(0, 3).map((s, i) => (
            <div key={s.slug} className={`flex flex-col rounded-3xl p-8 ${["bg-brand-soft", "bg-[#ddd9ff]", "bg-brand-dark text-white"][i]}`}>
              <h3 className="display text-[32px]">{s.name}</h3><p className={`mt-3 flex-1 ${i === 2 ? "text-white/80" : "text-ink2"}`}>{s.blurb}</p>
              <Link href={`/solutions/${s.slug}`} className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${i === 2 ? "text-white" : "text-brand"}`}>Learn more <Arrow /></Link>
            </div>))}
        </div>
      </section>

      <section className="container-x py-16">
        <SectionTitle title="Proof? We've got a plan for that." sub="Illustrative sample quotes that show the layout; swap in real customers as they come on." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {proof.map(([q, w, h]) => (
            <Link key={q} href={h} className="card p-8 transition hover:shadow-lg"><p className="display text-[24px] leading-snug">“{q}”</p><p className="mt-5 text-sm text-mute">{w}</p></Link>))}
        </div>
        <div className="mt-8 rounded-3xl bg-brand-soft p-8 md:p-12">
          <h3 className="display text-[28px] md:text-[36px]">Independent analyst recognition goes here</h3>
          <p className="mt-3 max-w-[640px] text-ink2">Reserve this panel for third-party validation, such as an analyst report or award, once CertPath has earned one.</p>
        </div>
      </section>

      <section className="container-x py-16">
        <SectionTitle title="Dive into all things CertPath and agentic trust" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[["Platform launch", "What's new in the latest release.", "/whats-new"], ["Analyst notes", "How GRC platforms are evaluated.", "/resources#blog"], ["SOC 2 checklist", "Every step, owner and deadline.", "/resources#guides"], ["ISO 27001 checklist", "Clause-by-clause guidance.", "/resources#guides"]].map(([t, d, h]) => (
            <Link key={t} href={h} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-lg"><div className="h-36 bg-gradient-to-br from-brand-hero to-brand" /><div className="p-6"><h3 className="display text-2xl">{t}</h3><p className="mt-1 text-sm text-ink2">{d}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">Read more <Arrow /></span></div></Link>))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
