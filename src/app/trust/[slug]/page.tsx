import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { Logo } from "@/components/Logo";
export const dynamic = "force-dynamic";

export default async function PublicTrust({ params }: { params: Promise<{ slug: string }> }) {
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { data: t } = await sb.from("cp_trust_pages").select("*").eq("slug", (await params).slug).eq("published", true).maybeSingle();
  if (!t) notFound();
  return (
    <div className="min-h-screen bg-paper"><div className="container-x max-w-[800px] py-16">
      <Logo height={30} /><h1 className="mt-10 text-[48px]">{t.headline}</h1><p className="mt-4 whitespace-pre-wrap text-lg text-ink2">{t.summary}</p>
      <p className="mt-10 text-sm text-mute">Powered by CertPath. Control-level status is shown only when the owner enables it through an authenticated export.</p>
    </div></div>
  );
}
