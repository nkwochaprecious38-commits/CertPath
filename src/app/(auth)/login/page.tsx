"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { AuthShell } from "@/components/AuthShell";

function Form() {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    if (error) { setErr(error.message); setBusy(false); return; }
    const next = sp.get("next"); router.replace(next && next.startsWith("/app") ? next : "/app"); router.refresh();
  }
  return (
    <AuthShell title="Welcome back" sub="Log in to your CertPath workspace." footer={<>New to CertPath? <Link className="font-semibold text-brand" href="/signup">Create an account</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium">Work email<input className="input mt-1" name="email" type="email" autoComplete="email" required /></label>
        <label className="block text-sm font-medium">Password<input className="input mt-1" name="password" type="password" autoComplete="current-password" required /></label>
        <div className="text-right text-sm"><Link className="text-brand" href="/forgot-password">Forgot password?</Link></div>
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        <button disabled={busy} className="btn btn-primary btn-lg w-full disabled:opacity-60">{busy ? "Signing in…" : "Log in"}</button>
      </form>
    </AuthShell>
  );
}
export default function Login() { return <Suspense><Form /></Suspense>; }
