import { getCtx, type ReadyCtx } from "@/lib/app";
import { ActionForm, Confirm, DownloadEvidence } from "@/components/app-client";
import { deleteEvidence, evidenceUrl, uploadEvidence } from "../actions";
export const metadata = { title: "Evidence" };
const size = (b: number) => b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;

export default async function Evidence() {
  const ctx = (await getCtx()) as ReadyCtx;
  const [{ data: ev }, { data: controls }] = await Promise.all([
    ctx.sb.from("cp_evidence").select("*, cp_controls(code,title)").eq("org_id", ctx.org.id).order("created_at", { ascending: false }),
    ctx.sb.from("cp_controls").select("id,code,title").eq("org_id", ctx.org.id).order("code"),
  ]);
  const used = (ev ?? []).reduce((s, r) => s + Number(r.size_bytes ?? 0), 0);
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Evidence vault</h1><p className="text-ink2">{size(used)} of {ctx.limits.storageMb} MB used. Files are private to your workspace.</p></div>
      <section className="card p-6"><h2 className="font-semibold">Upload evidence</h2>
        <ActionForm action={uploadEvidence} submit="Upload" className="mt-3 grid gap-3 md:grid-cols-2"><input className="input" type="file" name="file" required />
          <select name="control" className="input" defaultValue=""><option value="">Not linked to a control</option>{(controls ?? []).map((c) => <option key={c.id} value={c.id}>{c.code} · {c.title}</option>)}</select></ActionForm></section>
      <section className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead><tr className="border-b border-line bg-paper text-mute"><th className="p-4">File</th><th className="p-4">Control</th><th className="p-4">Size</th><th className="p-4">Added</th><th /></tr></thead>
        <tbody>{(ev ?? []).map((e) => { const c = Array.isArray(e.cp_controls) ? e.cp_controls[0] : e.cp_controls; return (
          <tr key={e.id} className="border-b border-line last:border-0"><td className="p-4 font-medium">{e.name}</td><td className="p-4 text-ink2">{c ? `${c.code} · ${c.title}` : "—"}</td><td className="p-4">{size(Number(e.size_bytes))}</td><td className="p-4">{new Date(e.created_at).toLocaleDateString()}</td>
            <td className="space-x-4 p-4 text-right"><DownloadEvidence path={e.storage_path} get={evidenceUrl} /><Confirm onConfirm={deleteEvidence.bind(null, e.id, e.storage_path)} /></td></tr>); })}
          {!ev?.length && <tr><td colSpan={5} className="p-8 text-center text-ink2">No evidence uploaded yet.</td></tr>}</tbody></table></section>
    </div>
  );
}
