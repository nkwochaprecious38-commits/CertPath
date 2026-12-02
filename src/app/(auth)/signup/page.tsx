"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { AuthShell } from "@/components/AuthShell";

function Form() {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(""); const [info, setInfo] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setInfo("");
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password.length < 8) { setErr("Password must be at least 8 characters."); setBusy(false); return; }
    const { data, error } = await supabaseBrowser().auth.signUp({
      email: String(f.get("email")), password,
      options: { data: { full_name: String(f.get("name")), company: String(f.get("company")) }, emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) { setErr(error.message); setBusy(false); return; }
    if (data.user && data.user.identities?.length === 0) { setErr("An account with this email already exists. Try logging in."); setBusy(false); return; }
    if (data.session) { const plan = sp.get("plan"); router.replace(plan ? `/app/billing?plan=${plan}` : "/app"); router.refresh(); }
    else { setInfo("Check your inbox to confirm your email, then log in."); setBusy(false); }
  }
  return (
    <AuthShell title="Start with CertPath" sub="Create your workspace in under a minute." footer={<>Already have an account? <Link className="font-semibold text-brand" href="/login">Log in</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium">Full name<input className="input mt-1" name="name" autoComplete="name" required /></label>
        <label className="block text-sm font-medium">Company<input className="input mt-1" name="company" autoComplete="organization" required /></label>
        <label className="block text-sm font-medium">Work email<input className="input mt-1" name="email" type="email" autoComplete="email" required /></label>
        <label className="block text-sm font-medium">Password<input className="input mt-1" name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        {info && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">{info}</p>}
        <button disabled={busy} className="btn btn-primary btn-lg w-full disabled:opacity-60">{busy ? "Creating account…" : "Create account"}</button>
      </form>
    </AuthShell>
  );
}
export default function Signup() { return <Suspense><Form /></Suspense>; }
