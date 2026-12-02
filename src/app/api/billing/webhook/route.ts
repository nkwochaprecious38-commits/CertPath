import { NextResponse } from "next/server";
import { z } from "zod";
import { timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase/server";

/**
 * Trusted plan activation. Call this from your payment provider's webhook (or manually from an admin script)
 * with header `x-webhook-secret: $BILLING_WEBHOOK_SECRET`.  Body: { email, plan, reference? }
 * A browser redirect after checkout is NEVER treated as proof of payment.
 */
const Body = z.object({ email: z.string().email(), plan: z.enum(["starter", "growth", "scale"]), reference: z.string().max(200).optional(), status: z.enum(["active", "canceled"]).default("active") });

export async function POST(req: Request) {
  const secret = process.env.BILLING_WEBHOOK_SECRET; const given = req.headers.get("x-webhook-secret") ?? "";
  const ok = secret && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret));
  if (!ok) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const admin = supabaseAdmin(); if (!admin) return NextResponse.json({ error: "SUPABASE_SERVICE_ROLE_KEY is not set" }, { status: 503 });
  const p = Body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const { email, plan, reference, status } = p.data;
  const { data: users } = await admin.auth.admin.listUsers({ perPage: 1000 });
  const u = users?.users.find((x) => x.email?.toLowerCase() === email.toLowerCase());
  if (!u) return NextResponse.json({ error: "No user with that email" }, { status: 404 });
  const { data: m } = await admin.from("cp_members").select("org_id").eq("user_id", u.id).limit(1).maybeSingle();
  if (!m) return NextResponse.json({ error: "User has no workspace" }, { status: 404 });
  await admin.from("cp_organizations").update(status === "active" ? { plan, plan_status: "active" } : { plan: "free", plan_status: "canceled" }).eq("id", m.org_id);
  await admin.from("cp_subscriptions").insert({ org_id: m.org_id, plan, status, reference, confirmed_at: new Date().toISOString() });
  await admin.from("cp_notifications").insert({ org_id: m.org_id, title: status === "active" ? `Your ${plan} plan is active` : "Subscription canceled", body: "Billing confirmed by our payment provider." });
  return NextResponse.json({ ok: true });
}
