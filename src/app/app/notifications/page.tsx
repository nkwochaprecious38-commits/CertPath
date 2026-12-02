import { getCtx, type ReadyCtx } from "@/lib/app";
import { markAllRead } from "../actions";
export const metadata = { title: "Notifications" };
export default async function Notifications() {
  const ctx = (await getCtx()) as ReadyCtx;
  const { data } = await ctx.sb.from("cp_notifications").select("*").eq("org_id", ctx.org.id).order("created_at", { ascending: false }).limit(50);
  return (<div className="max-w-[760px] space-y-6"><div className="flex items-center justify-between"><h1 className="text-[36px]">Notifications</h1><form action={async () => { "use server"; await markAllRead(); }}><button className="btn btn-ghost !py-1.5 text-sm">Mark all read</button></form></div>
    <ul className="space-y-3">{(data ?? []).map((n) => (<li key={n.id} className={`card p-5 ${n.read ? "opacity-70" : "border-brand"}`}><p className="font-semibold">{n.title}</p><p className="text-sm text-ink2">{n.body}</p><time className="text-xs text-mute">{new Date(n.created_at).toLocaleString()}</time></li>))}{!data?.length && <li className="text-ink2">You&apos;re all caught up.</li>}</ul></div>);
}
