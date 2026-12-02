"use client";
import { useState } from "react";
import { AiButton } from "@/components/app-client";
export function VendorAi({ vendorId }: { vendorId: string }) {
  const [doc, setDoc] = useState("");
  return (<details className="mt-4"><summary className="cursor-pointer text-sm font-semibold text-brand">Summarise a security document with AI</summary>
    <textarea className="input mt-3" rows={5} value={doc} onChange={(e) => setDoc(e.target.value)} placeholder="Paste text from the vendor's SOC 2 report, questionnaire or security whitepaper (min. 20 characters)" />
    <div className="mt-3">{doc.trim().length >= 20 ? <AiButton label="Summarise" body={{ kind: "vendor", vendorId, document: doc }} /> : <span className="text-xs text-mute">Paste at least 20 characters to enable.</span>}</div></details>);
}
