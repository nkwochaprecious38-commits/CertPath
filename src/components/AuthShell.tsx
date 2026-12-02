import Link from "next/link";
import { Logo } from "./Logo";
export function AuthShell({ title, sub, children, footer }: { title: string; sub?: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 md:px-14">
        <Logo height={32} />
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          <h1 className="text-[40px]">{title}</h1>{sub && <p className="mt-2 text-ink2">{sub}</p>}
          <div className="mt-8">{children}</div>
          {footer && <p className="mt-6 text-sm text-ink2">{footer}</p>}
        </div>
        <p className="text-xs text-mute"><Link href="/legal/terms" className="underline">Terms</Link> · <Link href="/legal/privacy" className="underline">Privacy</Link></p>
      </div>
      <div className="relative hidden overflow-hidden bg-brand-hero lg:block"><div className="dots absolute inset-0 opacity-60 mix-blend-soft-light" aria-hidden />
        <div className="relative flex h-full flex-col justify-center p-14"><p className="display text-[40px] leading-tight">“Compliance finally feels like part of how we build.”</p>
          <p className="mt-4 text-sm">Get audit-ready with continuous monitoring, automated evidence and an AI agent that never sleeps.</p></div></div>
    </div>
  );
}
