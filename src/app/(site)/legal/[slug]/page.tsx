import { notFound } from "next/navigation";
const T: Record<string, [string, string[]]> = {
  terms: ["Terms of Service", ["These are template terms for a development build. Have counsel review and replace them before you accept customers.", "By using CertPath you agree to use the service lawfully and keep your credentials secure.", "Subscriptions are billed monthly through our payment provider and may be cancelled at any time."]],
  privacy: ["Privacy Policy", ["This is a template privacy policy for a development build. Replace it with a reviewed policy before launch.", "We store the account and workspace data you submit in our database provider and process AI requests only on the content you send.", "You can request export or deletion of your data by contacting support."]],
};
export default async function Legal({ params }: { params: Promise<{ slug: string }> }) {
  const t = T[(await params).slug]; if (!t) notFound();
  return (<section className="container-x max-w-[760px] py-20"><h1 className="text-5xl">{t[0]}</h1><div className="mt-8 space-y-4 text-ink2">{t[1].map((p) => <p key={p}>{p}</p>)}</div></section>);
}
