"use client";
import { useTransition } from "react";
import { toggleIntegration } from "../actions";
export function Toggle({ provider, on }: { provider: string; on: boolean }) {
  const [p, t] = useTransition();
  return <button disabled={p} onClick={() => t(async () => { await toggleIntegration(provider, !on); })} className={`btn !py-1.5 text-sm ${on ? "btn-primary" : "btn-ghost"}`}>{on ? "In scope ✓" : "Add"}</button>;
}
