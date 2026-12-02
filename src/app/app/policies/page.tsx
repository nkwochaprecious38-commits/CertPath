import { getCtx, aiUsed, type ReadyCtx } from "@/lib/app";
import { ActionForm, Confirm, AiButton } from "@/components/app-client";
import { deleteRow, savePolicy } from "../actions";
import { PolicyAi } from "./ai";
export const metadata = { title: "Policies" };

export default async function Policies() {
  const ctx = (await getCtx()) as ReadyCtx; const used = await aiUsed(ctx);
  const { data } = await ctx.sb.from("cp_policies").select("*").eq("org_id", ctx.org.id).order("updated_at", { ascending: false });
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Policies</h1><p className="text-ink2">Draft, review and publish. AI credits: {used}/{ctx.limits.aiCredits} used this month.</p></div>
      <section className="card p-6"><h2 className="font-semibold">Generate a policy with AI</h2><p className="text-sm text-mute">Costs 1 credit. The result is saved as a draft for you to review.</p><PolicyAi /></section>
      <section className="card p-6"><h2 className="font-semibold">New policy</h2>
        <ActionForm action={savePolicy} submit="Save policy" className="mt-3 space-y-3"><input className="input" name="title" placeholder="Title" required /><textarea className="input" name="body" rows={4} placeholder="Policy text (Markdown)" /></ActionForm></section>
      {(data ?? []).map((p) => (
        <details key={p.id} className="card p-6"><summary className="flex cursor-pointer list-wrap items-center justify-between gap-3"><span className="font-semibold">{p.title}{p.ai_generated && <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs text-brand">AI draft</span>}</span><span className="text-sm capitalize text-mute">{p.status}</span></summary>
          <ActionForm action={savePolicy} submit="Update" resetOnOk={false} className="mt-4 space-y-3"><input type="hidden" name="id" value={p.id} /><input className="input" name="title" defaultValue={p.title} required />
            <textarea className="input font-mono text-[13px]" name="body" rows={14} defaultValue={p.body} /><select className="input max-w-xs" name="status" defaultValue={p.status}><option>draft</option><option>published</option><option>archived</option></select></ActionForm>
          <div className="mt-3"><Confirm onConfirm={deleteRow.bind(null, "cp_policies", p.id, "/app/policies")} /></div></details>))}
    </div>
  );
}
