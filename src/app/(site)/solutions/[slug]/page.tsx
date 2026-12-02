import { notFound } from "next/navigation";
import Link from "next/link";
import { findSolution, solutions } from "@/content/site";
import { DemoForm, FeatureGrid, FinalCta, MockWindow, QuoteBlock, SectionTitle } from "@/components/ui";

export function generateStaticParams() { return solutions.map((s) => ({ slug: s.slug })); }
export default async function Solution({ params }: { params: Promise<{ slug: string }> }) {
  const s = findSolution((await params).slug); if (!s) notFound();
  return (
    <>
      <section className="px-3 md:px-4"><div className="relative overflow-hidden rounded-[28px] bg-brand-hero px-5 pt-16 text-center md:pt-24">
        <div className="dots absolute inset-0 opacity-60 mix-blend-soft-light" aria-hidden />
        <div className="relative"><p className="eyebrow mb-4">SOLUTIONS · {s.name}</p>
          <h1 className="rise mx-auto max-w-[820px] text-[44px] md:text-[64px]">{s.hero}</h1>
          <p className="mx-auto mt-5 max-w-[600px] text-lg">{s.heroSub}</p>
          <div className="mt-8"><DemoForm /></div><div className="mt-14"><MockWindow /></div></div></div></section>
      <section className="container-x py-20"><SectionTitle title="Why teams choose CertPath" />
        <div className="mt-12"><FeatureGrid items={s.sections} cols={s.sections.length === 4 ? 4 : 3} /></div></section>
      <QuoteBlock {...s.quote} />
      <section className="bg-white py-20"><div className="container-x"><SectionTitle title="Built for how you work" /><div className="mt-12"><FeatureGrid items={s.extras} cols={s.extras.length === 4 ? 4 : 3} tone="soft" /></div></div></section>
      <section className="container-x py-16 text-center"><h2 className="text-[34px]">See other solutions</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">{solutions.filter((x) => x.slug !== s.slug).map((x) => (<Link key={x.slug} href={`/solutions/${x.slug}`} className="btn btn-ghost">{x.name}</Link>))}</div></section>
      <FinalCta title="Trust from day one" sub="Get a personalised demo and a plan sized to your team in 30 minutes." />
    </>
  );
}
