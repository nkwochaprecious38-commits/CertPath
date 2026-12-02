import { getCtx, type ReadyCtx } from "@/lib/app";
import { frameworks } from "@/content/site";
import { ActionForm, Confirm, StatusSelect } from "@/components/app-client";
import { addControl, addFramework, deleteRow, setControlStatus } from "../actions";

export const metadata = { title: "Frameworks" };
const ST = ["needs_work", "in_progress", "passing", "not_applicable"];
const dot: Record<string, string> = { needs_work: "bg-red-400", in_progress: "bg-amber-400", passing: "bg-green-500", not_applicable: "bg-ink/20" };

export default async function Frameworks() {
  const ctx = (await getCtx()) as ReadyCtx;
  const [{ data: mine }, { data: controls }] = await Promise.all([
    ctx.sb.from("cp_org_frameworks").select("framework").eq("org_id", ctx.org.id),
    ctx.sb.from("cp_controls").select("*").eq("org_id", ctx.org.id).order("code"),
  ]);
  const have = new Set((mine ?? []).map((m) => m.framework));
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Frameworks and controls</h1><p className="text-ink2">Using {have.size} of {ctx.limits.frameworks > 50 ? "unlimited" : ctx.limits.frameworks} frameworks on your plan.</p></div>
      <section className="card p-6"><h2 className="font-semibold">Add a framework</h2>
        <ActionForm action={addFramework} submit="Add framework" className="mt-3"><select name="framework" className="input max-w-sm" required defaultValue="">
          <option value="" disabled>Choose…</option>{frameworks.filter((f) => !have.has(f.slug)).map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}</select></ActionForm></section>
      {[...have].map((slug) => {
        const list = (controls ?? []).filter((c) => c.framework === slug); const pass = list.filter((c) => c.status === "passing").length;
        return (<section key={slug} className="card overflow-hidden"><div className="flex items-center justify-between border-b border-line p-5"><h2 className="display text-2xl">{frameworks.find((f) => f.slug === slug)?.name ?? slug}</h2><span className="text-sm text-mute">{pass}/{list.length} passing</span></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><tbody>{list.map((c) => (
            <tr key={c.id} className="border-b border-line last:border-0"><td className="w-24 p-4 font-mono text-xs text-mute">{c.code}</td>
              <td className="p-4"><p className="flex items-center gap-2 font-medium"><i className={`h-2 w-2 rounded-full ${dot[c.status]}`} />{c.title}</p><p className="text-mute">{c.description}</p></td>
              <td className="p-4"><StatusSelect value={c.status} options={ST} onChange={setControlStatus.bind(null, c.id)} /></td>
              <td className="p-4 text-right"><Confirm onConfirm={deleteRow.bind(null, "cp_controls", c.id, "/app/frameworks")} /></td></tr>))}</tbody></table></div>
          <details className="border-t border-line p-5"><summary className="cursor-pointer text-sm font-semibold text-brand">Add custom control</summary>
            <ActionForm action={addControl} submit="Add control" className="mt-4 grid gap-3 md:grid-cols-2"><input type="hidden" name="framework" value={slug} />
              <input className="input" name="code" placeholder="Code (e.g. CC9.9)" /><input className="input" name="title" placeholder="Title" required /><input className="input md:col-span-2" name="description" placeholder="Description" />
              <input className="input" name="owner" type="email" placeholder="Owner email" /><input className="input" name="due" type="date" /></ActionForm></details></section>);
      })}
    </div>
  );
}
