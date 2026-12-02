import { DemoRequestForm } from "./form";
export const metadata = { title: "Get a demo" };
export default async function Demo({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  return (
    <section className="px-3 md:px-4"><div className="relative overflow-hidden rounded-[28px] bg-brand-hero px-5 py-16 md:py-24">
      <div className="dots absolute inset-0 opacity-60 mix-blend-soft-light" aria-hidden />
      <div className="relative mx-auto grid max-w-[1100px] items-center gap-12 md:grid-cols-2">
        <div><h1 className="text-[44px] md:text-[60px]">See CertPath in 30 minutes</h1>
          <ul className="mt-6 space-y-3 text-lg">{["A walk-through built around your frameworks", "A realistic timeline to your first report", "A plan sized to your team"].map((t) => <li key={t} className="flex gap-3"><span>✓</span>{t}</li>)}</ul></div>
        <DemoRequestForm defaultEmail={email} />
      </div></div></section>
  );
}
