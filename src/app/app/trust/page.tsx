import Link from "next/link";
import { getCtx, type ReadyCtx } from "@/lib/app";
import { ActionForm } from "@/components/app-client";
import { saveTrust } from "../actions";
export const metadata = { title: "Trust Center" };
export default async function Trust() {
  const ctx = (await getCtx()) as ReadyCtx;
  const { data: t } = await ctx.sb.from("cp_trust_pages").select("*").eq("org_id", ctx.org.id).maybeSingle();
  return (
    <div className="max-w-[760px] space-y-6">
      <div><h1 className="text-[36px]">Trust Center</h1><p className="text-ink2">Publish a public page with your live control status.</p></div>
      <section className="card p-6"><ActionForm action={saveTrust} submit="Save" resetOnOk={false} className="space-y-3">
        <label className="block text-sm font-medium">Page address<div className="mt-1 flex items-center gap-2"><span className="text-mute">/trust/</span><input className="input" name="slug" defaultValue={t?.slug ?? ctx.org.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")} required /></div></label>
        <label className="block text-sm font-medium">Headline<input className="input mt-1" name="headline" defaultValue={t?.headline ?? `Security at ${ctx.org.name}`} /></label>
        <label className="block text-sm font-medium">Summary<textarea className="input mt-1" name="summary" rows={3} defaultValue={t?.summary ?? ""} /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_controls" defaultChecked={t?.show_controls ?? true} /> Show live control status</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={t?.published ?? false} /> Published (visible to anyone with the link)</label></ActionForm></section>
      {t?.published && <Link className="btn btn-ghost" href={`/trust/${t.slug}`} target="_blank">Open public page ↗</Link>}
    </div>
  );
}
