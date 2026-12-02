import Link from "next/link";
import { plans, faqs, freeLimits } from "@/content/site";
import { FinalCta, SectionTitle } from "@/components/ui";
export const metadata = { title: "Plans and pricing" };

const rows: [string, string | number, ...(string | number)[]][] = [
  ["Frameworks", freeLimits.frameworks, ...plans.map((p) => p.limits.frameworks > 50 ? "Unlimited" : p.limits.frameworks)],
  ["AI credits / month", freeLimits.aiCredits, ...plans.map((p) => p.limits.aiCredits)],
  ["Evidence storage", `${freeLimits.storageMb} MB`, ...plans.map((p) => p.limits.storageMb >= 1000 ? `${p.limits.storageMb / 1000} GB` : `${p.limits.storageMb} MB`)],
  ["Policy templates", "✓", "✓", "✓", "✓"], ["Risk register", "✓", "✓", "✓", "✓"],
  ["Vendor reviews", "—", "—", "✓", "✓"], ["Trust Center", "—", "—", "✓", "✓"], ["Questionnaire automation", "—", "—", "✓", "✓"],
  ["Custom frameworks and API", "—", "—", "—", "✓"], ["Support", "Community", "Email", "Priority", "Dedicated"],
];

export default function Pricing() {
  return (
    <>
      <section className="px-3 md:px-4"><div className="relative overflow-hidden rounded-[28px] bg-brand-hero px-5 pb-24 pt-20 text-center">
        <div className="dots absolute inset-0 opacity-60 mix-blend-soft-light" aria-hidden />
        <div className="relative"><h1 className="text-[44px] md:text-[64px]">Find your plan</h1>
          <p className="mx-auto mt-4 max-w-[560px] text-lg">Whether you&apos;re starting small or operating at scale, CertPath helps you reach your goals. All plans are monthly in USD.</p></div></div></section>

      <section className="container-x -mt-14 relative">
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.id} className={`flex flex-col rounded-3xl bg-white p-8 shadow-sm ${"popular" in p && p.popular ? "ring-2 ring-brand" : "border border-line"}`}>
              {"popular" in p && p.popular && <span className="mb-3 w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
              <h2 className="display text-[32px]">{p.name}</h2><p className="mt-1 text-ink2">{p.blurb}</p>
              <p className="mt-6"><span className="display text-[56px]">${p.price}</span><span className="text-mute"> / month</span></p>
              <ul className="my-6 flex-1 space-y-2.5 text-[15px]">{p.features.map((f) => (<li key={f} className="flex gap-2"><span className="text-brand">✓</span>{f}</li>))}</ul>
              <Link href={`/signup?plan=${p.id}`} className={`btn btn-lg ${"popular" in p && p.popular ? "btn-primary" : "btn-ghost"}`}>Get {p.name}</Link>
            </div>))}
        </div>
        <p className="mt-5 text-center text-sm text-mute">Checkout is handled securely by Selar. Create your account first so we can attach the plan to your workspace.</p>
      </section>

      <section className="container-x py-24">
        <SectionTitle title="Compare features" />
        <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-white">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead><tr className="border-b border-line bg-paper"><th className="p-4" /><th className="p-4">Free</th>{plans.map((p) => <th key={p.id} className="p-4">{p.name}</th>)}</tr></thead>
            <tbody>{rows.map(([n, ...v]) => (<tr key={n} className="border-b border-line last:border-0"><td className="p-4 font-medium">{n}</td>{v.map((x, i) => <td key={i} className="p-4 text-ink2">{x}</td>)}</tr>))}</tbody>
          </table>
        </div>
      </section>

      <section className="container-x max-w-[820px] pb-16">
        <SectionTitle title="Questions, answered" />
        <div className="mt-8 divide-y divide-line rounded-3xl border border-line bg-white">{faqs.map((f) => (
          <details key={f.q} className="group p-6"><summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">{f.q}<span className="text-brand transition group-open:rotate-45">+</span></summary><p className="mt-3 text-ink2">{f.a}</p></details>))}</div>
      </section>
      <FinalCta title="Get compliant and build trust, fast" />
    </>
  );
}
