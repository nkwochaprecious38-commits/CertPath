import { resources } from "@/content/site";
import { FinalCta, SectionTitle } from "@/components/ui";
export const metadata = { title: "Resources" };
const Group = ({ id, title, items }: { id: string; title: string; items: { title: string; kind: string; body: string }[] }) => (
  <section id={id} className="container-x py-14 scroll-mt-24"><h2 className="display text-[36px]">{title}</h2>
    <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((r) => (<article key={r.title} className="card overflow-hidden"><div className="h-28 bg-gradient-to-br from-brand-hero to-brand" /><div className="p-6"><p className="eyebrow text-brand">{r.kind}</p><h3 className="display mt-2 text-2xl">{r.title}</h3><p className="mt-2 text-sm text-ink2">{r.body}</p></div></article>))}</div></section>);
export default function Resources() {
  return (<><section className="container-x pt-20"><SectionTitle title="Security and compliance resources" sub="Guides, checklists and ideas for teams building trust." /></section>
    <Group id="guides" title="Guides and reports" items={resources.guides} /><Group id="blog" title="Blog" items={resources.blog} /><Group id="events" title="Events and webinars" items={resources.events} /><FinalCta /></>);
}
