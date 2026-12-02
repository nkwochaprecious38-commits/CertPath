import Link from "next/link";
import { getCtx, aiUsed, type ReadyCtx } from "@/lib/app";
import { plans } from "@/content/site";
import { ActionForm } from "@/components/app-client";
import { reportPayment } from "../actions";
export const metadata = { title: "Billing" };

export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const ctx = (await getCtx()) as ReadyCtx; const want = (await searchParams).plan;
  const [used, { data: subs }] = await Promise.all([aiUsed(ctx), ctx.sb.from("cp_subscriptions").select("*").eq("org_id", ctx.org.id).order("created_at", { ascending: false }).limit(10)]);
  const active = ctx.org.plan_status === "active";
  const pending = (subs ?? []).find((s) => s.status === "reported");
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Billing</h1><p className="text-ink2">Current plan: <strong className="capitalize">{active ? ctx.org.plan : "Free"}</strong>. AI credits {used}/{ctx.limits.aiCredits} · {ctx.limits.frameworks > 50 ? "unlimited" : ctx.limits.frameworks} framework(s) · {ctx.limits.storageMb} MB storage.</p></div>
      {pending && <div className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">Payment for the <strong>{pending.plan}</strong> plan was reported on {new Date(pending.created_at).toLocaleDateString()} and is awaiting confirmation. Your plan upgrades automatically once the payment provider&apos;s confirmation is received.</div>}
      <div className="grid gap-5 lg:grid-cols-3">{plans.map((p) => { const cur = active && ctx.org.plan === p.id; return (
        <div key={p.id} className={`card flex flex-col p-6 ${want === p.id ? "ring-2 ring-brand" : ""}`}><h2 className="display text-2xl">{p.name}</h2><p className="mt-1"><span className="display text-4xl">${p.price}</span><span className="text-mute"> / mo</span></p>
          <ul className="my-4 flex-1 space-y-1.5 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          {cur ? <span className="btn btn-ghost pointer-events-none">Current plan</span> : <Link href={p.link} target="_blank" rel="noopener" className="btn btn-primary">Pay with Selar ↗</Link>}</div>); })}</div>
      <section className="card max-w-[640px] p-6"><h2 className="font-semibold">Already paid?</h2><p className="text-sm text-ink2">Plans are activated only after server-side confirmation, never from a redirect. Tell us which plan you paid for and your Selar order reference so we can match it.</p>
        <ActionForm action={reportPayment} submit="Submit for confirmation" className="mt-3 grid gap-3 md:grid-cols-2"><select className="input" name="plan" defaultValue={want ?? ""} required><option value="" disabled>Plan…</option>{plans.map((p) => <option key={p.id} value={p.id}>{p.name} (${p.price})</option>)}</select><input className="input" name="reference" placeholder="Selar order reference" /></ActionForm></section>
      <section className="card overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><thead><tr className="border-b border-line bg-paper text-mute"><th className="p-4">Date</th><th className="p-4">Plan</th><th className="p-4">Status</th><th className="p-4">Reference</th></tr></thead>
        <tbody>{(subs ?? []).map((s) => <tr key={s.id} className="border-b border-line last:border-0"><td className="p-4">{new Date(s.created_at).toLocaleDateString()}</td><td className="p-4 capitalize">{s.plan}</td><td className="p-4 capitalize">{s.status}</td><td className="p-4 text-mute">{s.reference ?? "—"}</td></tr>)}{!subs?.length && <tr><td colSpan={4} className="p-6 text-center text-ink2">No billing history.</td></tr>}</tbody></table></section>
    </div>
  );
}
