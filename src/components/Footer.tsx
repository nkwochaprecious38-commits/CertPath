import Link from "next/link";
import { Logo } from "./Logo";
import { frameworks, products } from "@/content/site";

const col = (title: string, links: [string, string][]) => (
  <div key={title}>
    <h4 className="mb-4 text-sm font-semibold">{title}</h4>
    <ul className="space-y-2.5 text-[14px] text-ink2">
      {links.map(([l, h]) => (<li key={l}><Link href={h} className="hover:text-brand">{l}</Link></li>))}
    </ul>
  </div>
);

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-white">
      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-6">
          {col("Product", products.filter((p) => !["trust-management-platform", "api"].includes(p.slug)).map((p) => [p.name, `/products/${p.slug}`] as [string, string]))}
          {col("Frameworks", frameworks.slice(0, 12).map((f) => [f.name, `/products/${f.slug}`] as [string, string]).concat([["All frameworks", "/frameworks"]]))}
          <div className="space-y-10">
            {col("Platform", [["Integrations", "/integrations"], ["CertPath AI", "/products/ai"], ["API", "/products/api"], ["What's new", "/whats-new"]])}
            {col("Solutions", [["Startup", "/solutions/startup"], ["Mid-market", "/solutions/mid-market"], ["Enterprise", "/solutions/enterprise"], ["AWS", "/solutions/aws"]])}
          </div>
          <div className="space-y-10">
            {col("Become a partner", [["Program overview", "/partners/partner-program"], ["Service providers", "/partners/service-providers"], ["Auditors", "/partners/auditors"]])}
            {col("Find a partner", [["Service provider directory", "/partners/find-a-partner"], ["Auditor directory", "/partners/find-a-partner"]])}
          </div>
          <div className="space-y-10">
            {col("Resources", [["All resources", "/resources"], ["Customer stories", "/customers"], ["Pricing", "/pricing"], ["Request a demo", "/demo"]])}
            {col("Articles", [["ISO 27001 documentation", "/resources#guides"], ["HIPAA checklist", "/resources#guides"], ["GDPR checklist", "/resources#guides"]])}
          </div>
          {col("Company", [["About", "/company/about"], ["Careers", "/company/careers"], ["Press", "/company/press"], ["Security", "/company/security"], ["Log in", "/login"], ["Sign up", "/signup"]])}
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-[13px] text-mute md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5"><Logo height={26} /><span>© {new Date().getFullYear()} CertPath. All rights reserved.</span></div>
          <div className="flex flex-wrap gap-5">
            <Link href="/legal">Legal Center</Link><Link href="/legal/terms">Terms</Link><Link href="/legal/privacy">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
