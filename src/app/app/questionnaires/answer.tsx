"use client";
import { useState, useTransition } from "react";
import { saveAnswer } from "../actions";
export function AnswerEditor({ id, answer, status }: { id: string; answer: string; status: string }) {
  const [v, setV] = useState(answer); const [p, t] = useTransition(); const [err, setErr] = useState("");
  const go = (approve: boolean) => t(async () => { const r = await saveAnswer(id, v, approve); setErr(r.ok ? "" : r.error ?? "Failed"); });
  return (<div className="mt-1.5"><textarea className="input text-sm" rows={2} value={v} onChange={(e) => setV(e.target.value)} placeholder="Answer…" />
    <div className="mt-1.5 flex items-center gap-3 text-sm"><span className={`rounded-full px-2 py-0.5 text-xs ${status === "approved" ? "bg-green-100 text-green-800" : status === "ai_drafted" ? "bg-brand-soft text-brand" : "bg-line text-mute"}`}>{status.replace("_", " ")}</span>
      <button disabled={p || !v.trim()} onClick={() => go(true)} className="font-semibold text-brand disabled:opacity-40">Approve</button>
      <button disabled={p} onClick={() => go(false)} className="text-ink2">Save draft</button>{err && <span className="text-red-600">{err}</span>}</div></div>);
}
