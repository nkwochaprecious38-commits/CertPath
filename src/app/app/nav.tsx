"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const items: [string, string][] = [["Overview", "/app"], ["Frameworks", "/app/frameworks"], ["Evidence", "/app/evidence"], ["Policies", "/app/policies"], ["Risks", "/app/risks"], ["Vendors", "/app/vendors"], ["Questionnaires", "/app/questionnaires"], ["Trust Center", "/app/trust"], ["Integrations", "/app/integrations"], ["Notifications", "/app/notifications"], ["Billing", "/app/billing"], ["Settings", "/app/settings"]];
export function AppNav({ unread }: { unread: number }) {
  const p = usePathname();
  return (<nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Workspace">{items.map(([l, h]) => {
    const on = h === "/app" ? p === h : p.startsWith(h);
    return (<Link key={h} href={h} aria-current={on ? "page" : undefined} className={`flex shrink-0 items-center justify-between rounded-xl px-3 py-2 text-[14px] font-medium ${on ? "bg-brand-soft text-brand" : "text-ink2 hover:bg-ink/5"}`}>{l}{l === "Notifications" && unread > 0 && <span className="ml-2 rounded-full bg-brand px-2 text-xs text-white">{unread}</span>}</Link>);
  })}</nav>);
}
