import { getCtx, type ReadyCtx } from "@/lib/app";
import { ActionForm } from "@/components/app-client";
import { saveSettings } from "../actions";
export const metadata = { title: "Settings" };
export default async function Settings() {
  const ctx = (await getCtx()) as ReadyCtx;
  const { data: p } = await ctx.sb.from("cp_profiles").select("*").eq("id", ctx.user.id).maybeSingle();
  return (<div className="max-w-[560px] space-y-6"><h1 className="text-[36px]">Settings</h1>
    <section className="card p-6"><ActionForm action={saveSettings} submit="Save changes" resetOnOk={false} className="space-y-3">
      <label className="block text-sm font-medium">Full name<input className="input mt-1" name="name" defaultValue={p?.full_name ?? ""} /></label>
      <label className="block text-sm font-medium">Job title<input className="input mt-1" name="job_title" defaultValue={p?.job_title ?? ""} /></label>
      <label className="block text-sm font-medium">Company / workspace name<input className="input mt-1" name="org" defaultValue={ctx.org.name} disabled={ctx.role !== "owner"} /></label>
      <p className="text-sm text-mute">Signed in as {ctx.user.email} · role: {ctx.role}</p></ActionForm></section></div>);
}
