"use client";
import { useActionState, useRef, useState, useTransition } from "react";
import type { Result } from "@/app/app/actions";

export function ActionForm({ action, children, submit, className = "", resetOnOk = true }: {
  action: (s: Result | null, f: FormData) => Promise<Result>; children: React.ReactNode; submit: string; className?: string; resetOnOk?: boolean;
}) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, run, pending] = useActionState(async (s: Result | null, f: FormData) => { const r = await action(s, f); if (r.ok && resetOnOk) ref.current?.reset(); return r; }, null);
  return (
    <form ref={ref} action={run} className={className}>
      {children}
      {state?.error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      {state?.ok && <p role="status" className="mt-3 text-sm text-green-700">Saved.</p>}
      <button disabled={pending} className="btn btn-primary mt-4 disabled:opacity-60">{pending ? "Working…" : submit}</button>
    </form>
  );
}

export function Confirm({ label = "Delete", onConfirm }: { label?: string; onConfirm: () => Promise<Result> }) {
  const [p, t] = useTransition(); const [err, setErr] = useState("");
  return (<span><button className="text-sm text-red-600 hover:underline disabled:opacity-50" disabled={p} onClick={() => { if (confirm("Are you sure? This cannot be undone.")) t(async () => { const r = await onConfirm(); if (!r.ok) setErr(r.error ?? "Failed"); }); }}>{p ? "…" : label}</button>{err && <span className="ml-2 text-xs text-red-600">{err}</span>}</span>);
}

export function StatusSelect({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => Promise<Result> }) {
  const [p, t] = useTransition(); const [err, setErr] = useState("");
  return (<span><select aria-label="Status" value={value} disabled={p} className="rounded-lg border border-ink/20 bg-white px-2 py-1 text-sm" onChange={(e) => { const v = e.target.value; t(async () => { const r = await onChange(v); setErr(r.ok ? "" : r.error ?? "Failed"); }); }}>
    {options.map((o) => <option key={o} value={o}>{o.replace(/_/g, " ")}</option>)}</select>{err && <span className="ml-2 text-xs text-red-600">{err}</span>}</span>);
}

export function AiButton({ body, label, onDone }: { body: object; label: string; onDone?: (j: Record<string, unknown>) => void }) {
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  return (<span><button className="btn btn-dark !py-2 disabled:opacity-60" disabled={busy} onClick={async () => {
    setBusy(true); setMsg("");
    try { const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) setMsg(j.error ?? "AI request failed"); else { onDone?.(j); window.location.reload(); } }
    catch { setMsg("Network error. Try again."); } finally { setBusy(false); }
  }}>{busy ? "Thinking…" : `✨ ${label}`}</button>{msg && <p role="alert" className="mt-2 text-sm text-red-600">{msg}</p>}</span>);
}

export function DownloadEvidence({ path, get }: { path: string; get: (p: string) => Promise<string | null> }) {
  const [p, t] = useTransition();
  return <button className="text-sm text-brand hover:underline" disabled={p} onClick={() => t(async () => { const u = await get(path); if (u) window.open(u, "_blank"); else alert("Could not create a download link."); })}>{p ? "…" : "Download"}</button>;
}
