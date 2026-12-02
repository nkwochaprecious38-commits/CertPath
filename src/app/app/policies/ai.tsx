"use client";
import { useState } from "react";
import { AiButton } from "@/components/app-client";
export function PolicyAi() {
  const [title, setTitle] = useState("Information Security Policy"); const [context, setContext] = useState("");
  return (<div className="mt-3 space-y-3"><input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Policy title" />
    <textarea className="input" rows={2} value={context} onChange={(e) => setContext(e.target.value)} placeholder="Optional context: cloud provider, team size, data you handle" />
    <AiButton label="Generate draft" body={{ kind: "policy", title, context: context || undefined }} /></div>);
}
