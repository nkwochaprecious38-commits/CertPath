import Link from "next/link";
import { getCtx, aiUsed, type ReadyCtx } from "@/lib/app";
import { frameworks } from "@/content/site";

export default async function Overview() {
  const ctx = (await getCtx()) as ReadyCtx; const { sb, org } = ctx;
  const [{ data: controls }, { data: risks }, { data: vendors }, { data: notes }, { data: ev }] = await Promise.all([
    sb.from("cp_controls").select("framework,status").eq("org_id", org.id),
    sb.from("cp_risks").select("score,status").eq("org_id", org.id),
    sb.from("cp_vendors").select("status").eq("org_id", org.id),
    sb.from("cp_notifications").select("id,title,created_at,read").eq("org_id", org.id).order("created_at", { ascending: false }).limit(4),
    sb.from("cp_evidence").select("size_bytes").eq("org_id", org.id),
  ]);
  const used = await aiUsed(ctx);
  const byFw = new Map<string, { total: number; pass: number }>();
  (controls ?? []).forEach((c) => { const e = byFw.get(c.framework) ?? { total: 0, pass: 0 }; if (c.status !== "not_applicable") { e.total++; if (c.status === "passing") e.pass++; } byFw.set(c.framework, e); });
  const failing = (controls ?? []).filter((c) => c.status === "needs_work").length;
  const openRisks = (risks ?? []).filter((r) => r.status !== "closed");
  const high = openRisks.filter((r) => r.score >= 15).length;
  const storage = (ev ?? []).reduce((s, r) => s + Number(r.size_bytes ?? 0), 0) / 1048576;
  const tiles: [string, string | number, string][] = [["Controls needing work", failing, "/app/frameworks"], ["Open risks", openRisks.length, "/app/risks"], ["High-severity risks", high, "/app/risks"], ["Vendors to review", (vendors ?? []).filter((v) => v.status === "to_review").length, "/app/vendors"]];
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Overview</h1><p className="text-ink2">Your compliance posture at a glance.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{tiles.map(([l, v, h]) => (<Link key={l} href={h} className="card p-5 transition hover:border-brand"><p className="text-sm text-mute">{l}</p><p className="display text-[44px]">{v}</p></Link>))}</div>
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="card p-6 xl:col-span-2"><h2 className="text-lg font-semibold">Framework readiness</h2>
          {byFw.size === 0 ? <p className="mt-4 text-ink2">No frameworks yet. <Link className="text-brand underline" href="/app/frameworks">Add one</Link>.</p> :
            <div className="mt-5 space-y-5">{[...byFw].map(([k, v]) => { const pct = v.total ? Math.round((v.pass / v.total) * 100) : 0; return (<div key={k}><div className="mb-1 flex justify-between text-sm"><span className="font-medium">{frameworks.find((f) => f.slug === k)?.name ?? k}</span><span className="text-mute">{v.pass}/{v.total} controls · {pct}%</span></div><div className="h-2.5 rounded-full bg-line"><div className="h-full rounded-full bg-brand transition-all" style={{ width: `${pct}%` }} /></div></div>); })}</div>}
        </section>
        <section className="card p-6"><h2 className="text-lg font-semibold">Usage this month</h2>
          <div className="mt-5 space-y-5 text-sm">
            <div><div className="mb-1 flex justify-between"><span>AI credits</span><span>{used} / {ctx.limits.aiCredits}</span></div><div className="h-2.5 rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (used / ctx.limits.aiCredits) * 100)}%` }} /></div></div>
            <div><div className="mb-1 flex justify-between"><span>Evidence storage</span><span>{storage.toFixed(1)} / {ctx.limits.storageMb} MB</span></div><div className="h-2.5 rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (storage / ctx.limits.storageMb) * 100)}%` }} /></div></div>
          </div><Link href="/app/billing" className="btn btn-ghost mt-6 w-full">Manage plan</Link></section>
      </div>
      <section className="card p-6"><div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Recent notifications</h2><Link className="text-sm text-brand" href="/app/notifications">View all</Link></div>
        <ul className="mt-3 divide-y divide-line">{(notes ?? []).map((n) => (<li key={n.id} className="flex justify-between py-3 text-sm"><span className={n.read ? "text-ink2" : "font-semibold"}>{n.title}</span><time className="text-mute">{new Date(n.created_at).toLocaleDateString()}</time></li>))}{!notes?.length && <li className="py-3 text-ink2">Nothing yet.</li>}</ul></section>
    </div>
  );
}
