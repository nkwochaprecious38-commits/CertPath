import { redirect } from "next/navigation";
import { supabaseServer } from "./supabase/server";
import { plans, freeLimits } from "@/content/site";

export type Ctx = Awaited<ReturnType<typeof getCtx>>;

export function limitsFor(plan: string, status: string) {
  if (status !== "active") return freeLimits;
  return plans.find((p) => p.id === plan)?.limits ?? freeLimits;
}

/** Loads the signed-in user + org. `setup` is true when the DB migration has not been applied. */
export async function getCtx() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: member, error } = await sb.from("cp_members").select("org_id, role, cp_organizations(id,name,plan,plan_status)").eq("user_id", user.id).limit(1).maybeSingle();
  if (error) return { sb, user, org: null, role: null, setup: true as const, setupError: error.message, limits: freeLimits };
  type Org = { id: string; name: string; plan: string; plan_status: string };
  const org = (Array.isArray(member?.cp_organizations) ? member?.cp_organizations[0] : member?.cp_organizations) as Org | undefined;
  if (!org) return { sb, user, org: null, role: null, setup: true as const, setupError: "No workspace found for this account. Run the migration, then create a new account.", limits: freeLimits };
  return { sb, user, org, role: member!.role as string, setup: false as const, setupError: "", limits: limitsFor(org.plan, org.plan_status) };
}
export type ReadyCtx = Extract<Ctx, { setup: false }>;

export function monthStartISO() { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); }

export async function aiUsed(ctx: ReadyCtx) {
  const { data } = await ctx.sb.from("cp_usage").select("units").eq("org_id", ctx.org.id).eq("kind", "ai").gte("created_at", monthStartISO());
  return (data ?? []).reduce((s, r) => s + (r.units as number), 0);
}
