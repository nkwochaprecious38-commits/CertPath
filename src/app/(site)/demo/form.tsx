"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export function DemoRequestForm({ defaultEmail }: { defaultEmail?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().from("cp_demo_requests").insert({
      email: String(f.get("email")), name: String(f.get("name") || ""), company: String(f.get("company") || ""),
      team_size: String(f.get("team_size") || ""), message: String(f.get("message") || ""),
    });
    if (error) { setState("error"); setMsg(error.code === "42501" || error.code === "PGRST205" || error.code === "42P01" ? "The database hasn't been initialised yet (run supabase/migrations/0001_certpath.sql)." : error.message); }
    else setState("done");
  }
  if (state === "done") return <div className="rounded-3xl bg-white p-10 text-center"><h2 className="display text-3xl">Thank you!</h2><p className="mt-2 text-ink2">Your request has been received. We&apos;ll be in touch within one business day.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-8 shadow-xl">
      <input className="input" name="name" placeholder="Full name" required />
      <input className="input" name="email" type="email" placeholder="Work email" defaultValue={defaultEmail} required />
      <input className="input" name="company" placeholder="Company" required />
      <select className="input" name="team_size" defaultValue=""><option value="" disabled>Team size</option>{["1-10", "11-50", "51-200", "201-1000", "1000+"].map((s) => <option key={s}>{s}</option>)}</select>
      <textarea className="input" name="message" rows={3} placeholder="Which frameworks do you need?" />
      {state === "error" && <p role="alert" className="text-sm text-red-600">{msg}</p>}
      <button disabled={state === "sending"} className="btn btn-primary btn-lg w-full disabled:opacity-60">{state === "sending" ? "Sending…" : "Request a demo"}</button>
    </form>
  );
}
