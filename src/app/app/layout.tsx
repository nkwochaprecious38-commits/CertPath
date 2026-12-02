import Link from "next/link";
import { Logo } from "@/components/Logo";
import { getCtx } from "@/lib/app";
import { AppNav } from "./nav";

export const metadata = { title: { default: "Workspace", template: "%s | CertPath" }, robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const ctx = await getCtx();
  let unread = 0;
  if (!ctx.setup) { const { count } = await ctx.sb.from("cp_notifications").select("id", { count: "exact", head: true }).eq("org_id", ctx.org.id).eq("read", false); unread = count ?? 0; }
  return (
    <div className="min-h-screen bg-[#f6f7fb] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-line bg-white p-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="mb-4 flex items-center justify-between lg:mb-6"><Logo height={28} href="/app" /></div>
        <AppNav unread={unread} />
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between border-b border-line bg-white px-5 py-3 md:px-8">
          <div className="min-w-0"><p className="truncate text-sm font-semibold">{ctx.setup ? "Workspace" : ctx.org.name}</p>
            {!ctx.setup && <p className="text-xs text-mute capitalize">{ctx.org.plan_status === "active" ? `${ctx.org.plan} plan` : "Free plan"}</p>}</div>
          <div className="flex items-center gap-3"><span className="hidden text-sm text-mute md:inline">{ctx.user.email}</span>
            <form action="/auth/signout" method="post"><button className="btn btn-ghost !py-1.5 text-sm">Log out</button></form></div>
        </header>
        <div className="p-5 md:p-8">
          {ctx.setup ? (
            <div className="card max-w-[720px] p-8"><h1 className="text-3xl">Finish database setup</h1>
              <p className="mt-3 text-ink2">You&apos;re signed in, but the CertPath tables aren&apos;t in this Supabase project yet. Open the Supabase SQL editor, paste the contents of <code className="rounded bg-paper px-1">supabase/migrations/0001_certpath.sql</code>, run it, then sign up again so your workspace is created.</p>
              <p className="mt-3 rounded-xl bg-paper p-3 font-mono text-xs text-mute">{ctx.setupError}</p>
              <Link href="/" className="btn btn-ghost mt-5">Back to site</Link></div>
          ) : children}
        </div>
      </div>
    </div>
  );
}
