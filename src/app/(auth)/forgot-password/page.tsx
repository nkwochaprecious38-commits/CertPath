"use client";
import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { AuthShell } from "@/components/AuthShell";
export default function Forgot() {
  const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setMsg("");
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await supabaseBrowser().auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
    if (error) setErr(error.message); else setMsg("If an account exists for that email, a reset link is on its way.");
    setBusy(false);
  }
  return (
    <AuthShell title="Reset your password" sub="We'll email you a secure link." footer={<Link className="font-semibold text-brand" href="/login">Back to log in</Link>}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium">Work email<input className="input mt-1" name="email" type="email" required /></label>
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        {msg && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">{msg}</p>}
        <button disabled={busy} className="btn btn-primary btn-lg w-full disabled:opacity-60">{busy ? "Sending…" : "Send reset link"}</button>
      </form>
    </AuthShell>
  );
}
