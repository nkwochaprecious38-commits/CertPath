import { integrationList } from "@/content/site";
import { FinalCta, SectionTitle, DemoForm } from "@/components/ui";
export const metadata = { title: "Integrations" };
export default function Integrations() {
  return (<><section className="px-3 md:px-4"><div className="relative overflow-hidden rounded-[28px] bg-brand-hero px-5 py-20 text-center"><div className="dots absolute inset-0 opacity-60 mix-blend-soft-light" aria-hidden />
    <div className="relative"><h1 className="text-[44px] md:text-[60px]">Connect the tools you already run</h1><p className="mx-auto mt-5 max-w-[560px] text-lg">Pull evidence automatically from 400+ systems across cloud, identity, code, HR and endpoint security.</p><div className="mt-8"><DemoForm /></div></div></div></section>
    <section className="container-x py-20"><SectionTitle title="Popular integrations" />
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">{integrationList.map((n) => (<div key={n} className="card grid h-28 place-items-center p-4 text-center transition hover:border-brand"><span className="mb-1 grid h-9 w-9 place-items-center rounded-lg bg-brand-soft font-semibold text-brand">{n[0]}</span><span className="text-sm font-medium">{n}</span></div>))}</div>
      <p className="mt-8 text-center text-sm text-mute">In the app, integrations are recorded per workspace; live data sync requires per-provider OAuth credentials that you configure.</p></section><FinalCta /></>);
}
