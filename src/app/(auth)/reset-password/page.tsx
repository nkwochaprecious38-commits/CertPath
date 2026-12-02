"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { AuthShell } from "@/components/AuthShell";
export default function Reset() {
  const router = useRouter(); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget); const p = String(f.get("password"));
    if (p.length < 8) { setErr("Password must be at least 8 characters."); setBusy(false); return; }
    if (p !== String(f.get("confirm"))) { setErr("Passwords do not match."); setBusy(false); return; }
    const { error } = await supabaseBrowser().auth.updateUser({ password: p });
    if (error) { setErr(error.message); setBusy(false); return; }
    router.replace("/app"); router.refresh();
  }
  return (
    <AuthShell title="Choose a new password" sub="Use at least 8 characters.">
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium">New password<input className="input mt-1" name="password" type="password" minLength={8} required /></label>
        <label className="block text-sm font-medium">Confirm password<input className="input mt-1" name="confirm" type="password" minLength={8} required /></label>
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        <button disabled={busy} className="btn btn-primary btn-lg w-full disabled:opacity-60">{busy ? "Saving…" : "Update password"}</button>
      </form>
    </AuthShell>
  );
}
