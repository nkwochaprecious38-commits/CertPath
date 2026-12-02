import { getCtx, type ReadyCtx } from "@/lib/app";
import { ActionForm, Confirm, StatusSelect } from "@/components/app-client";
import { addVendor, deleteRow, setVendorStatus } from "../actions";
import { VendorAi } from "./ai";
export const metadata = { title: "Vendors" };

export default async function Vendors() {
  const ctx = (await getCtx()) as ReadyCtx;
  const { data } = await ctx.sb.from("cp_vendors").select("*").eq("org_id", ctx.org.id).order("created_at", { ascending: false });
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Vendor risk</h1><p className="text-ink2">Intake, tier and review third parties. Paste a vendor&apos;s security document for an AI summary (1 credit).</p></div>
      <section className="card p-6"><h2 className="font-semibold">Add a vendor</h2>
        <ActionForm action={addVendor} submit="Add vendor" className="mt-3 grid gap-3 md:grid-cols-2"><input className="input" name="name" placeholder="Vendor name" required /><input className="input" name="category" placeholder="Category (e.g. Cloud hosting)" />
          <input className="input" name="website" placeholder="Website" /><select className="input" name="risk_tier" defaultValue="medium">{["low", "medium", "high", "critical"].map((t) => <option key={t}>{t}</option>)}</select>
          <textarea className="input md:col-span-2" name="notes" rows={2} placeholder="What data do they access?" /></ActionForm></section>
      {(data ?? []).map((v) => (
        <section key={v.id} className="card p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="display text-2xl">{v.name}</h2><p className="text-sm text-mute">{v.category} · {v.risk_tier} risk</p></div>
          <div className="flex items-center gap-4"><StatusSelect value={v.status} options={["to_review", "in_review", "approved", "rejected"]} onChange={setVendorStatus.bind(null, v.id)} /><Confirm onConfirm={deleteRow.bind(null, "cp_vendors", v.id, "/app/vendors")} /></div></div>
          {v.notes && <p className="mt-3 text-sm text-ink2">{v.notes}</p>}
          {v.ai_summary && <div className="mt-4 whitespace-pre-wrap rounded-2xl bg-brand-soft p-4 text-sm">{v.ai_summary}</div>}
          <VendorAi vendorId={v.id} /></section>))}
      {!data?.length && <p className="text-ink2">No vendors yet.</p>}
    </div>
  );
}
