import { customers } from "@/content/site";
import { FinalCta, SectionTitle } from "@/components/ui";
export const metadata = { title: "Customer stories" };
export default function Customers() {
  return (<><section className="container-x pt-20"><SectionTitle title="Hear from teams who trust CertPath" sub="Illustrative sample stories that show the layout. Replace with real, approved customer stories before launch." />
    <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{customers.map((c) => (<article key={c.slug} className="card p-8"><p className="eyebrow text-brand">{c.result}</p><h2 className="display mt-4 text-3xl">{c.name}</h2><p className="mt-3 text-lg">“{c.quote}”</p><p className="mt-4 text-sm text-mute">{c.who}</p></article>))}</div></section><FinalCta /></>);
}
