"use server";
import { revalidatePath } from "next/cache";

import { z } from "zod";
import { getCtx, type ReadyCtx } from "@/lib/app";
import { frameworks } from "@/content/site";

async function ready(): Promise<ReadyCtx> { const c = await getCtx(); if (c.setup) throw new Error("Database is not initialised"); return c; }
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
export type Result = { ok: boolean; error?: string };
const fail = (e: unknown): Result => ({ ok: false, error: e instanceof Error ? e.message : "Something went wrong" });
const done = (p: string): Result => { revalidatePath(p); return { ok: true }; };

const TEMPLATE = [
  ["01", "Information security policy approved", "A written policy is approved by leadership and communicated to staff."],
  ["02", "Access control enforced", "Access is granted on least privilege and reviewed periodically."],
  ["03", "Multi-factor authentication required", "MFA protects administrative and production access."],
  ["04", "Data encrypted in transit and at rest", "Customer data uses strong encryption."],
  ["05", "Logging and monitoring enabled", "Security events are logged and reviewed."],
  ["06", "Vulnerability management process", "Vulnerabilities are identified and remediated on a defined SLA."],
  ["07", "Incident response plan tested", "An incident response plan exists and is exercised."],
  ["08", "Vendor risk managed", "Third parties are assessed before onboarding."],
  ["09", "Security awareness training completed", "Personnel complete training on hire and annually."],
  ["10", "Business continuity and backups verified", "Backups are taken and restores are tested."],
];

export async function addFramework(_: Result | null, f: FormData): Promise<Result> {
  try {
    const c = await ready(); const slug = str(f, "framework");
    const fw = frameworks.find((x) => x.slug === slug); if (!fw) return { ok: false, error: "Unknown framework" };
    const { count } = await c.sb.from("cp_org_frameworks").select("id", { count: "exact", head: true }).eq("org_id", c.org.id);
    if ((count ?? 0) >= c.limits.frameworks) return { ok: false, error: `Your plan allows ${c.limits.frameworks} framework(s). Upgrade in Billing to add more.` };
    const { error } = await c.sb.from("cp_org_frameworks").insert({ org_id: c.org.id, framework: slug });
    if (error) return { ok: false, error: error.code === "23505" ? "Framework already added" : error.message };
    if (slug !== "soc-2") await c.sb.from("cp_controls").insert(TEMPLATE.map(([code, title, description]) => ({ org_id: c.org.id, framework: slug, code: `${fw.name.replace(/\s/g, "")}-${code}`, title, description })));
    return done("/app/frameworks");
  } catch (e) { return fail(e); }
}
export async function setControlStatus(id: string, status: string): Promise<Result> {
  try { const c = await ready(); const s = z.enum(["needs_work", "in_progress", "passing", "not_applicable"]).parse(status);
    const { error } = await c.sb.from("cp_controls").update({ status: s }).eq("id", id).eq("org_id", c.org.id); if (error) throw error; return done("/app/frameworks"); } catch (e) { return fail(e); }
}
export async function addControl(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const title = str(f, "title"); if (!title) return { ok: false, error: "Title is required" };
    const { error } = await c.sb.from("cp_controls").insert({ org_id: c.org.id, framework: str(f, "framework"), code: str(f, "code") || "CUSTOM", title, description: str(f, "description"), owner_email: str(f, "owner") || null, due_date: str(f, "due") || null });
    if (error) throw error; return done("/app/frameworks"); } catch (e) { return fail(e); }
}
export async function deleteRow(table: string, id: string, path: string): Promise<Result> {
  try { const c = await ready(); const t = z.enum(["cp_controls", "cp_policies", "cp_risks", "cp_vendors", "cp_questionnaires"]).parse(table);
    const { error } = await c.sb.from(t).delete().eq("id", id).eq("org_id", c.org.id); if (error) throw error; return done(path); } catch (e) { return fail(e); }
}

export async function uploadEvidence(_: Result | null, f: FormData): Promise<Result> {
  try {
    const c = await ready(); const file = f.get("file");
    if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose a file" };
    if (file.size > 20 * 1024 * 1024) return { ok: false, error: "Files are limited to 20 MB" };
    const { data: rows } = await c.sb.from("cp_evidence").select("size_bytes").eq("org_id", c.org.id);
    const used = (rows ?? []).reduce((s, r) => s + Number(r.size_bytes ?? 0), 0);
    if (used + file.size > c.limits.storageMb * 1024 * 1024) return { ok: false, error: `Storage limit reached (${c.limits.storageMb} MB). Upgrade in Billing.` };
    const safe = file.name.replace(/[^\w.\-]+/g, "_"); const path = `${c.org.id}/${crypto.randomUUID()}-${safe}`;
    const up = await c.sb.storage.from("cp-evidence").upload(path, file, { contentType: file.type || "application/octet-stream" });
    if (up.error) return { ok: false, error: up.error.message };
    const { error } = await c.sb.from("cp_evidence").insert({ org_id: c.org.id, control_id: str(f, "control") || null, name: file.name, storage_path: path, size_bytes: file.size, mime: file.type, uploaded_by: c.user.id });
    if (error) { await c.sb.storage.from("cp-evidence").remove([path]); throw error; }
    return done("/app/evidence");
  } catch (e) { return fail(e); }
}
export async function deleteEvidence(id: string, path: string): Promise<Result> {
  try { const c = await ready(); await c.sb.storage.from("cp-evidence").remove([path]); const { error } = await c.sb.from("cp_evidence").delete().eq("id", id).eq("org_id", c.org.id); if (error) throw error; return done("/app/evidence"); } catch (e) { return fail(e); }
}
export async function evidenceUrl(path: string): Promise<string | null> {
  const c = await ready(); const { data } = await c.sb.storage.from("cp-evidence").createSignedUrl(path, 60); return data?.signedUrl ?? null;
}

export async function savePolicy(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const id = str(f, "id"); const row = { title: str(f, "title"), body: str(f, "body"), status: z.enum(["draft", "published", "archived"]).parse(str(f, "status") || "draft"), updated_at: new Date().toISOString() };
    if (!row.title) return { ok: false, error: "Title is required" };
    const q = id ? c.sb.from("cp_policies").update(row).eq("id", id).eq("org_id", c.org.id) : c.sb.from("cp_policies").insert({ ...row, org_id: c.org.id });
    const { error } = await q; if (error) throw error; return done("/app/policies"); } catch (e) { return fail(e); }
}
export async function addRisk(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const p = z.object({ title: z.string().min(3), likelihood: z.coerce.number().int().min(1).max(5), impact: z.coerce.number().int().min(1).max(5) }).safeParse({ title: str(f, "title"), likelihood: str(f, "likelihood"), impact: str(f, "impact") });
    if (!p.success) return { ok: false, error: "Enter a title and ratings from 1 to 5" };
    const { error } = await c.sb.from("cp_risks").insert({ ...p.data, org_id: c.org.id, description: str(f, "description"), mitigation: str(f, "mitigation") }); if (error) throw error; return done("/app/risks"); } catch (e) { return fail(e); }
}
export async function setRiskStatus(id: string, status: string): Promise<Result> {
  try { const c = await ready(); const s = z.enum(["open", "mitigating", "accepted", "closed"]).parse(status); const { error } = await c.sb.from("cp_risks").update({ status: s }).eq("id", id).eq("org_id", c.org.id); if (error) throw error; return done("/app/risks"); } catch (e) { return fail(e); }
}
export async function addVendor(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const name = str(f, "name"); if (!name) return { ok: false, error: "Vendor name is required" };
    const { error } = await c.sb.from("cp_vendors").insert({ org_id: c.org.id, name, category: str(f, "category"), website: str(f, "website"), risk_tier: z.enum(["low", "medium", "high", "critical"]).parse(str(f, "risk_tier") || "medium"), notes: str(f, "notes") }); if (error) throw error; return done("/app/vendors"); } catch (e) { return fail(e); }
}
export async function setVendorStatus(id: string, status: string): Promise<Result> {
  try { const c = await ready(); const s = z.enum(["to_review", "in_review", "approved", "rejected"]).parse(status); const { error } = await c.sb.from("cp_vendors").update({ status: s }).eq("id", id).eq("org_id", c.org.id); if (error) throw error; return done("/app/vendors"); } catch (e) { return fail(e); }
}
export async function createQuestionnaire(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const name = str(f, "name"); const qs = str(f, "questions").split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 100);
    if (!name || !qs.length) return { ok: false, error: "Add a name and at least one question (one per line)" };
    const { data, error } = await c.sb.from("cp_questionnaires").insert({ org_id: c.org.id, name, requester: str(f, "requester") }).select("id").single(); if (error) throw error;
    const { error: e2 } = await c.sb.from("cp_questions").insert(qs.map((question, position) => ({ org_id: c.org.id, questionnaire_id: data.id, question, position }))); if (e2) throw e2;
    return done("/app/questionnaires"); } catch (e) { return fail(e); }
}
export async function saveAnswer(id: string, answer: string, approve: boolean): Promise<Result> {
  try { const c = await ready(); const { error } = await c.sb.from("cp_questions").update({ answer, status: approve ? "approved" : "ai_drafted" }).eq("id", id).eq("org_id", c.org.id); if (error) throw error; return done("/app/questionnaires"); } catch (e) { return fail(e); }
}
export async function toggleIntegration(provider: string, connect: boolean): Promise<Result> {
  try { const c = await ready();
    if (connect) { const { error } = await c.sb.from("cp_integrations").upsert({ org_id: c.org.id, provider, status: "connected", note: "Recorded in CertPath. Live sync requires provider credentials." }, { onConflict: "org_id,provider" }); if (error) throw error; }
    else { const { error } = await c.sb.from("cp_integrations").delete().eq("org_id", c.org.id).eq("provider", provider); if (error) throw error; }
    return done("/app/integrations"); } catch (e) { return fail(e); }
}
export async function saveTrust(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const slug = str(f, "slug").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/^-+|-+$/g, "");
    if (slug.length < 3) return { ok: false, error: "Slug must be at least 3 characters" };
    const { error } = await c.sb.from("cp_trust_pages").upsert({ org_id: c.org.id, slug, headline: str(f, "headline"), summary: str(f, "summary"), published: f.get("published") === "on", show_controls: f.get("show_controls") === "on", updated_at: new Date().toISOString() }, { onConflict: "org_id" });
    if (error) return { ok: false, error: error.code === "23505" ? "That address is taken" : error.message }; return done("/app/trust"); } catch (e) { return fail(e); }
}
export async function markAllRead(): Promise<Result> {
  try { const c = await ready(); await c.sb.from("cp_notifications").update({ read: true }).eq("org_id", c.org.id).eq("read", false); return done("/app/notifications"); } catch (e) { return fail(e); }
}
export async function saveSettings(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const org = str(f, "org");
    await c.sb.from("cp_profiles").upsert({ id: c.user.id, full_name: str(f, "name"), job_title: str(f, "job_title"), company: org, org_id: c.org.id });
    if (org && c.role === "owner") { const { error } = await c.sb.from("cp_organizations").update({ name: org }).eq("id", c.org.id); if (error) throw error; }
    return done("/app/settings"); } catch (e) { return fail(e); }
}
export async function reportPayment(_: Result | null, f: FormData): Promise<Result> {
  try { const c = await ready(); const plan = z.enum(["starter", "growth", "scale"]).safeParse(str(f, "plan")); if (!plan.success) return { ok: false, error: "Choose a plan" };
    const { error } = await c.sb.from("cp_subscriptions").insert({ org_id: c.org.id, plan: plan.data, status: "reported", reference: str(f, "reference").slice(0, 200) }); if (error) throw error;
    return done("/app/billing"); } catch (e) { return fail(e); }
}
