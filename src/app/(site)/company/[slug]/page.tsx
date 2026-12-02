import { notFound } from "next/navigation";
import { company } from "@/content/site";
import { FeatureGrid, FinalCta, SectionTitle } from "@/components/ui";
export function generateStaticParams() { return Object.keys(company).map((slug) => ({ slug })); }
export default async function Company({ params }: { params: Promise<{ slug: string }> }) {
  const c = company[(await params).slug as keyof typeof company]; if (!c) notFound();
  return (<><section className="container-x pt-20"><SectionTitle title={c.title} /><div className="mx-auto mt-8 max-w-[720px] space-y-4 text-lg text-ink2">{c.body.map((p) => <p key={p}>{p}</p>)}</div></section>
    <section className="container-x py-16"><FeatureGrid items={c.values} cols={4} /></section><FinalCta /></>);
}
