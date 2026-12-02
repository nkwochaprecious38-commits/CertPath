import { NextResponse } from "next/server";
import { z } from "zod";
import { getCtx, aiUsed } from "@/lib/app";
import { AiError, SYSTEM, gemini, geminiJson } from "@/lib/ai";

export const maxDuration = 60;

const Body = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("policy"), title: z.string().min(3).max(120), context: z.string().max(2000).optional() }),
  z.object({ kind: z.literal("vendor"), vendorId: z.string().uuid(), document: z.string().min(20).max(20000) }),
  z.object({ kind: z.literal("questionnaire"), questionnaireId: z.string().uuid() }),
]);

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const ctx = await getCtx();
  if (ctx.setup) return NextResponse.json({ error: "Database is not initialised." }, { status: 503 });
  const { sb, org, user } = ctx; const b = parsed.data;

  const used = await aiUsed(ctx);
  const cost = b.kind === "questionnaire" ? 5 : 1;
  if (used + cost > ctx.limits.aiCredits)
    return NextResponse.json({ error: `AI credit limit reached (${used}/${ctx.limits.aiCredits} this month). Upgrade your plan for more.` }, { status: 402 });

  try {
    if (b.kind === "policy") {
      const body = await gemini(`Write a complete ${b.title} for a company called "${org.name}". Use Markdown with numbered sections: Purpose, Scope, Roles and Responsibilities, Policy Statements, Exceptions, Enforcement, Review. ${b.context ? `Company context: ${b.context}` : ""}`, { system: SYSTEM });
      const { data, error } = await sb.from("cp_policies").insert({ org_id: org.id, title: b.title, body, ai_generated: true }).select("id").single();
      if (error) throw new AiError(error.message);
      await sb.from("cp_usage").insert({ org_id: org.id, user_id: user.id, kind: "ai", units: 1 });
      return NextResponse.json({ ok: true, id: data.id });
    }
    if (b.kind === "vendor") {
      const summary = await gemini(`Summarise this vendor security document for a risk reviewer. Output Markdown with: Overview, Certifications mentioned, Data handling, Red flags, Recommended risk tier (low/medium/high/critical) with one-line justification.\n\n---\n${b.document}`, { system: SYSTEM });
      const { error } = await sb.from("cp_vendors").update({ ai_summary: summary }).eq("id", b.vendorId).eq("org_id", org.id);
      if (error) throw new AiError(error.message);
      await sb.from("cp_usage").insert({ org_id: org.id, user_id: user.id, kind: "ai", units: 1 });
      return NextResponse.json({ ok: true });
    }
    // questionnaire: draft answers for all unanswered questions, grounded in controls + policies
    const { data: qs } = await sb.from("cp_questions").select("id,question").eq("questionnaire_id", b.questionnaireId).eq("org_id", org.id).eq("status", "unanswered").order("position").limit(40);
    if (!qs?.length) return NextResponse.json({ error: "No unanswered questions." }, { status: 400 });
    const [{ data: controls }, { data: policies }] = await Promise.all([
      sb.from("cp_controls").select("code,title,status").eq("org_id", org.id).limit(80),
      sb.from("cp_policies").select("title,body,status").eq("org_id", org.id).eq("status", "published").limit(8),
    ]);
    const knowledge = `CONTROLS:\n${(controls ?? []).map((c) => `- ${c.code} ${c.title} [${c.status}]`).join("\n")}\n\nPUBLISHED POLICIES:\n${(policies ?? []).map((p) => `## ${p.title}\n${p.body.slice(0, 1500)}`).join("\n\n")}`;
    const Out = z.object({ answers: z.array(z.object({ id: z.string(), answer: z.string().max(1500), confident: z.boolean() })) });
    const out = await geminiJson(
      `Answer each security questionnaire question using ONLY the knowledge below. If the knowledge does not support an answer, set confident=false and answer "Needs human review: <what is missing>".\n\n${knowledge}\n\nQUESTIONS (JSON):\n${JSON.stringify(qs)}`,
      { type: "OBJECT", properties: { answers: { type: "ARRAY", items: { type: "OBJECT", properties: { id: { type: "STRING" }, answer: { type: "STRING" }, confident: { type: "BOOLEAN" } }, required: ["id", "answer", "confident"] } } }, required: ["answers"] },
      Out, SYSTEM);
    const valid = new Set(qs.map((q) => q.id)); let n = 0;
    for (const a of out.answers) { if (!valid.has(a.id)) continue; await sb.from("cp_questions").update({ answer: a.answer, status: "ai_drafted" }).eq("id", a.id).eq("org_id", org.id); n++; }
    await sb.from("cp_usage").insert({ org_id: org.id, user_id: user.id, kind: "ai", units: cost });
    return NextResponse.json({ ok: true, drafted: n });
  } catch (e) {
    const err = e instanceof AiError ? e : new AiError("Unexpected error.");
    return NextResponse.json({ error: err.message }, { status: err.status });
  }
}
