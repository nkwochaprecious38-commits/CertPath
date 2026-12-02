import { getCtx, type ReadyCtx } from "@/lib/app";
import { ActionForm, Confirm, StatusSelect } from "@/components/app-client";
import { addRisk, deleteRow, setRiskStatus } from "../actions";
export const metadata = { title: "Risks" };
const tone = (s: number) => s >= 15 ? "bg-red-500 text-white" : s >= 8 ? "bg-amber-400" : "bg-green-400";
const num = [1, 2, 3, 4, 5];

export default async function Risks() {
  const ctx = (await getCtx()) as ReadyCtx;
  const { data } = await ctx.sb.from("cp_risks").select("*").eq("org_id", ctx.org.id).order("score", { ascending: false });
  const open = (data ?? []).filter((r) => r.status !== "closed");
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Risk register</h1><p className="text-ink2">Score = likelihood × impact (1–25). 15+ is high severity.</p></div>
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <section className="card p-6"><h2 className="font-semibold">Add a risk</h2>
          <ActionForm action={addRisk} submit="Add risk" className="mt-3 grid gap-3 md:grid-cols-2"><input className="input md:col-span-2" name="title" placeholder="Risk title" required />
            <label className="text-sm">Likelihood<select className="input mt-1" name="likelihood" defaultValue="3">{num.map((n) => <option key={n}>{n}</option>)}</select></label>
            <label className="text-sm">Impact<select className="input mt-1" name="impact" defaultValue="3">{num.map((n) => <option key={n}>{n}</option>)}</select></label>
            <input className="input md:col-span-2" name="mitigation" placeholder="Planned mitigation" /></ActionForm></section>
        <section className="card p-6"><h2 className="font-semibold">Heat map</h2>
          <div className="mt-3 grid grid-cols-5 gap-1" role="img" aria-label="Risk heat map">{[5, 4, 3, 2, 1].flatMap((imp) => num.map((lik) => { const n = open.filter((r) => r.impact === imp && r.likelihood === lik).length;
            return <div key={`${imp}${lik}`} className={`grid aspect-square place-items-center rounded text-sm font-semibold ${tone(imp * lik)} ${n ? "" : "opacity-40"}`}>{n || ""}</div>; }))}</div>
          <p className="mt-2 text-xs text-mute">Rows: impact (high at top). Columns: likelihood.</p></section>
      </div>
      <section className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead><tr className="border-b border-line bg-paper text-mute"><th className="p-4">Score</th><th className="p-4">Risk</th><th className="p-4">Status</th><th /></tr></thead>
        <tbody>{(data ?? []).map((r) => (<tr key={r.id} className="border-b border-line last:border-0"><td className="p-4"><span className={`rounded-lg px-2.5 py-1 font-semibold ${tone(r.score)}`}>{r.score}</span></td>
          <td className="p-4"><p className="font-medium">{r.title}</p><p className="text-mute">{r.mitigation}</p></td><td className="p-4"><StatusSelect value={r.status} options={["open", "mitigating", "accepted", "closed"]} onChange={setRiskStatus.bind(null, r.id)} /></td>
          <td className="p-4 text-right"><Confirm onConfirm={deleteRow.bind(null, "cp_risks", r.id, "/app/risks")} /></td></tr>))}
          {!data?.length && <tr><td colSpan={4} className="p-8 text-center text-ink2">No risks recorded.</td></tr>}</tbody></table></section>
    </div>
  );
}
