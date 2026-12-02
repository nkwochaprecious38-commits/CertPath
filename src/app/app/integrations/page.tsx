import { getCtx, type ReadyCtx } from "@/lib/app";
import { integrationList } from "@/content/site";
import { Toggle } from "./toggle";
export const metadata = { title: "Integrations" };
export default async function Integrations() {
  const ctx = (await getCtx()) as ReadyCtx;
  const { data } = await ctx.sb.from("cp_integrations").select("provider").eq("org_id", ctx.org.id);
  const on = new Set((data ?? []).map((d) => d.provider));
  return (
    <div className="space-y-6"><div><h1 className="text-[36px]">Integrations</h1><p className="max-w-[720px] text-ink2">Mark the systems in scope for your program. Automated syncing needs OAuth credentials for each provider, which aren&apos;t configured in this build, so connections here are recorded for scoping and audit trails only.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{integrationList.map((n) => (<div key={n} className="card flex items-center justify-between p-5"><span className="font-medium">{n}</span><Toggle provider={n} on={on.has(n)} /></div>))}</div></div>
  );
}
