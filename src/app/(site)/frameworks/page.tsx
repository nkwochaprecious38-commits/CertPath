import Link from "next/link";
import { frameworks } from "@/content/site";
import { FinalCta, SectionTitle } from "@/components/ui";
export const metadata = { title: "All frameworks" };
export default function Frameworks() {
  return (<><section className="container-x pt-20"><SectionTitle eyebrow="GET COMPLIANT" title="Every framework your customers ask for" sub={`${frameworks.length} standards supported, plus custom frameworks of your own.`} />
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{frameworks.map((f) => (
      <Link key={f.slug} href={`/products/${f.slug}`} className="card p-7 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"><h2 className="display text-3xl">{f.name}</h2><p className="mt-2 text-ink2">{f.tagline}</p></Link>))}</div></section><FinalCta /></>);
}
