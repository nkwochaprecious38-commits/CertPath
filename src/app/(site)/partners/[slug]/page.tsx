import { notFound } from "next/navigation";
import { FeatureGrid, FinalCta, SectionTitle } from "@/components/ui";
const P: Record<string, { title: string; sub: string; items: { title: string; body: string }[] }> = {
  "partner-program": { title: "Set yourself apart with CertPath", sub: "Join an ecosystem of advisors, implementers and auditors.", items: [{ title: "Referral rewards", body: "Earn for every customer you bring." }, { title: "Co-selling", body: "Work with our team on joint opportunities." }, { title: "Enablement", body: "Training, sandboxes and playbooks." }] },
  "service-providers": { title: "Build, scale and grow your business", sub: "Deliver compliance services on a platform clients can see.", items: [{ title: "Multi-client console", body: "Manage every client from a single view." }, { title: "Reusable playbooks", body: "Standardise delivery and margin." }, { title: "Client reporting", body: "Branded status reports at a click." }] },
  auditors: { title: "Elevate your clients' experiences", sub: "Review evidence where your clients already keep it.", items: [{ title: "Auditor workspace", body: "Read-only access to controls and evidence." }, { title: "Fewer requests", body: "Evidence is pre-collected and organised." }, { title: "Faster fieldwork", body: "Comments and sign-off in one place." }] },
  "find-a-partner": { title: "Find a partner", sub: "A directory of vetted service providers and auditors is coming soon. Tell us what you need and we'll introduce you.", items: [{ title: "Service providers", body: "vCISOs, implementers and managed services." }, { title: "Auditors", body: "Independent firms issuing SOC 2, ISO 27001 and more." }, { title: "Introductions", body: "Use the demo form to request a warm intro." }] },
};
export default async function Partner({ params }: { params: Promise<{ slug: string }> }) {
  const p = P[(await params).slug]; if (!p) notFound();
  return (<><section className="container-x pt-20"><SectionTitle title={p.title} sub={p.sub} /></section><section className="container-x py-16"><FeatureGrid items={p.items} /></section><FinalCta /></>);
}
