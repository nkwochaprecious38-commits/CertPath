import Link from "next/link";
import { notFound } from "next/navigation";
import { findProduct, products, frameworks } from "@/content/site";
import { DemoForm, FeatureGrid, FinalCta, MockWindow, QuoteBlock, SectionTitle, Arrow } from "@/components/ui";

export function generateStaticParams() { return [...products, ...frameworks].map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = findProduct((await params).slug); return { title: p?.name ?? "Product", description: p?.heroSub };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = findProduct((await params).slug); if (!p) notFound();
  const isFw = frameworks.some((f) => f.slug === p.slug);
  return (
    <>
      <section className="px-3 md:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-brand-hero px-5 pt-16 text-center md:pt-24">
          <div className="dots absolute inset-0 opacity-60 mix-blend-soft-light" aria-hidden />
          <div className="relative">
            <p className="eyebrow mb-4">{isFw ? "FRAMEWORK" : "PRODUCT"} · {p.name}</p>
            <h1 className="rise mx-auto max-w-[860px] text-[40px] md:text-[60px]">{p.hero}</h1>
            <p className="rise mx-auto mt-5 max-w-[620px] text-lg" style={{ animationDelay: ".08s" }}>{p.heroSub}</p>
            <div className="rise mt-8" style={{ animationDelay: ".16s" }}><DemoForm /></div>
            <div className="mt-14"><MockWindow /></div>
          </div>
        </div>
      </section>

      {p.stat && (
        <section className="container-x pt-16 text-center"><p className="display text-[72px] text-brand">{p.stat.value}</p><p className="text-ink2">{p.stat.label}</p></section>)}

      <section className="container-x py-20">
        <SectionTitle title={isFw ? `Everything for ${p.name}, in one place` : `Automate and scale ${p.name.toLowerCase()}, pain free`} sub={p.blurb} />
        <div className="mt-14 space-y-16">
          {p.sections.map((s, i) => (
            <div key={s.title} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div><p className="eyebrow mb-3 text-brand">0{i + 1}</p><h3 className="display text-[32px] md:text-[40px]">{s.title}</h3><p className="mt-4 text-lg text-ink2">{s.body}</p></div>
              <div className="rounded-3xl bg-brand-soft p-6"><div className="space-y-3">{[70, 90, 55].map((w, k) => (<div key={k} className="flex items-center gap-3 rounded-xl bg-white p-4"><i className="h-8 w-8 rounded-lg bg-brand/15" /><div className="flex-1"><div className="h-2 rounded-full bg-ink/10" style={{ width: `${w}%` }} /><div className="mt-2 h-2 w-1/3 rounded-full bg-ink/5" /></div></div>))}</div></div>
            </div>))}
        </div>
      </section>

      <section className="bg-white py-20"><div className="container-x">
        <SectionTitle title={isFw ? `Additional ${p.name} features` : "Additional features"} />
        <div className="mt-12"><FeatureGrid items={p.extras} /></div>
      </div></section>

      {isFw && (
        <section className="container-x py-20"><SectionTitle title="Framework mapping" sub="Reuse evidence across the frameworks your customers ask for." />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">{frameworks.filter((f) => f.slug !== p.slug).slice(0, 4).map((f) => (
            <Link key={f.slug} href={`/products/${f.slug}`} className="card p-6 hover:border-brand"><h3 className="display text-2xl">{f.name}</h3><p className="text-sm text-ink2">{f.tagline}</p></Link>))}</div></section>)}

      <QuoteBlock {...p.quote} />

      <section className="container-x py-12">
        <SectionTitle title={`Learn more about ${p.name.toLowerCase()}`} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">{p.learn.map((l) => (
          <Link key={l.title} href="/resources#guides" className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-lg"><div className="h-28 bg-gradient-to-br from-brand-hero to-brand" /><div className="p-6"><h3 className="display text-2xl">{l.title}</h3><p className="mt-2 text-sm text-ink2">{l.body}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">Read <Arrow /></span></div></Link>))}</div>
      </section>
      <FinalCta title="Get compliant and build trust, fast" />
    </>
  );
}
