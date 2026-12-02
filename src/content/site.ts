// Single source of truth for the public site. Copy is original to CertPath.

export type Feature = { title: string; body: string };
export type Page = {
  slug: string; name: string; tagline: string; blurb: string; hero: string; heroSub: string;
  stat?: { value: string; label: string };
  sections: Feature[]; extras: Feature[]; quote: { text: string; who: string; role: string };
  learn: Feature[];
};

const quote = (text: string, who: string, role: string) => ({ text, who, role });
const learn: Feature[] = [
  { title: "The audit-readiness checklist", body: "A practical walk-through of what auditors ask for first, and how to have it ready in days." },
  { title: "SOC 2 in 90 days", body: "A week-by-week plan for small teams taking their first report to market." },
  { title: "ISO 27001 starter kit", body: "Scope, statement of applicability and risk register templates you can adapt." },
];

export const products: Page[] = [
  {
    slug: "automated-compliance", name: "Compliance", tagline: "Get compliant quickly and painlessly with automation.",
    blurb: "Get and stay compliant with automation, continuous monitoring and the CertPath Agent.",
    hero: "Spend far less time on every framework and every audit",
    heroSub: "CertPath collects the evidence you need, tests your controls every hour and tells you exactly what to fix next, so compliance stops eating your roadmap.",
    stat: { value: "82%", label: "less time per framework" },
    sections: [
      { title: "Every framework you need", body: "Start with SOC 2, ISO 27001, HIPAA or GDPR, or build your own. Controls are mapped across frameworks so one piece of evidence satisfies many requirements." },
      { title: "From reactive to real-time", body: "Replace point-in-time spreadsheets with continuous control monitoring. See the health of your program the moment something drifts." },
      { title: "Actionable alerts, guided fixes", body: "Hourly automated tests across your cloud, identity and code tools raise an alert with the failing resource and a step-by-step remediation." },
      { title: "One platform from zero to certified", body: "An in-app roadmap walks you through scoping, policies, training, evidence and the audit itself." },
    ],
    extras: [
      { title: "Policy management", body: "Auditor-ready templates for every framework, a guided builder and employee acceptance tracking." },
      { title: "Personnel management", body: "Security awareness training, onboarding checklists and offboarding tasks for every hire." },
      { title: "Pre-built and custom controls", body: "Use the built-in library or bring your own controls; the Agent maps them to automated tests." },
      { title: "Partner network", body: "Vetted auditors, vCISOs and implementation partners available inside the product." },
      { title: "End-to-end audit support", body: "Plan, prepare and run the audit in one place, with auditors commenting directly on evidence." },
      { title: "Integrations", body: "Connect cloud providers, task trackers, HR systems and scanners to pull evidence automatically." },
    ],
    quote: quote("CertPath cut our audit prep from weeks of screenshots to an afternoon of review.", "Priya Raman", "Head of Security, Northlane"), learn,
  },
  {
    slug: "grc", name: "Continuous GRC", tagline: "Join the modern way to GRC.",
    blurb: "Governance, risk and compliance that runs continuously, not once a year.",
    hero: "GRC that keeps up with the way you ship",
    heroSub: "Bring policies, controls, risks, vendors and evidence into one live system of record that updates itself.",
    sections: [
      { title: "A single source of truth", body: "Stop reconciling spreadsheets. Every control, owner and artifact lives in one connected graph." },
      { title: "Always-on monitoring", body: "Automated checks run hourly so gaps surface in hours, not at the next audit." },
      { title: "Workflows people actually follow", body: "Tasks route to owners in Slack and your ticketing tool with due dates and escalation." },
    ],
    extras: [
      { title: "Cross-framework mapping", body: "Satisfy a requirement once and reuse it everywhere it applies." },
      { title: "Executive reporting", body: "Board-ready posture reports with trend lines and open risk." },
      { title: "Role-based access", body: "Give auditors, owners and executives exactly the view they need." },
    ],
    quote: quote("Our GRC program finally behaves like an engineering system: versioned, observable and automated.", "Daniel Okafor", "CISO, Fieldstone"), learn,
  },
  {
    slug: "personnel-access", name: "Personnel and Access", tagline: "Easily control user access and permissions.",
    blurb: "Know who has access to what, review it quickly and prove it to auditors.",
    hero: "Access reviews in minutes, not weeks",
    heroSub: "Pull accounts and permissions from every connected system, flag the exceptions and capture approvals automatically.",
    sections: [
      { title: "Unified identity inventory", body: "See every account across cloud, SaaS and code hosts, mapped to the person who owns it." },
      { title: "Automated access reviews", body: "Launch a quarterly review with one click. Reviewers approve or revoke from a single screen." },
      { title: "Onboarding and offboarding", body: "Checklists make sure laptops are encrypted, training is done and access is removed on the last day." },
    ],
    extras: [
      { title: "Security training", body: "Short videos and quizzes with completion tracking by employee." },
      { title: "Background checks", body: "Order and track checks without leaving the platform." },
      { title: "Device posture", body: "Confirm disk encryption, screen lock and OS updates on laptops." },
    ],
    quote: quote("Offboarding used to be a Slack thread. Now it is a checklist that closes itself.", "Marta Silva", "IT Lead, Brightwell"), learn,
  },
  {
    slug: "risk", name: "Risk Management", tagline: "Proactively manage risk to drive smarter decisions.",
    blurb: "See and manage risk in one place.",
    hero: "See risk clearly and act on it early",
    heroSub: "Build a living risk register, score what matters and link every risk to the controls and evidence that treat it.",
    sections: [
      { title: "Living risk register", body: "Start from scenario libraries, score likelihood and impact, and keep owners accountable." },
      { title: "Risk-to-control linkage", body: "Tie each risk to the controls that reduce it so leadership can see residual exposure." },
      { title: "Assessments on a schedule", body: "Recurring assessments assign owners, set due dates and track mitigation to closure." },
    ],
    extras: [
      { title: "Scenario library", body: "Hundreds of ready-to-use scenarios across technology, people and vendors." },
      { title: "Heat maps", body: "Visualise exposure across likelihood and impact at a glance." },
      { title: "AI-assisted drafting", body: "Describe a risk in plain language and let the Agent propose a scored entry." },
    ],
    quote: quote("The register is no longer a once-a-year document. It's the first thing I open on Monday.", "Tomás Herrera", "VP Risk, Solace"), learn,
  },
  {
    slug: "third-party-risk-management", name: "Third Party Risk Management", tagline: "Manage vendor onboarding and security reviews in one place.",
    blurb: "Stay on top of vendor risk with the CertPath Agent for TPRM.",
    hero: "Review vendors faster without cutting corners",
    heroSub: "Intake, tier, assess and monitor every vendor, with the Agent summarising security documents for you.",
    sections: [
      { title: "Structured vendor intake", body: "Collect business context and data-access details when a vendor is requested." },
      { title: "Agent-assisted reviews", body: "Upload a SOC 2 report or questionnaire and receive a summary of gaps and red flags." },
      { title: "Continuous monitoring", body: "Track renewals, certificate expiry and risk-tier changes across your whole vendor list." },
    ],
    extras: [
      { title: "Risk tiering", body: "Automatically tier vendors by data sensitivity and criticality." },
      { title: "Review workflows", body: "Route approvals to security, legal and the business owner." },
      { title: "Vendor directory", body: "A searchable record of every contract, review and document." },
    ],
    quote: quote("We went from 40-day vendor reviews to under a week.", "Aisha Bello", "GRC Manager, Tidewater"), learn,
  },
  {
    slug: "questionnaire-automation", name: "Questionnaire Automation", tagline: "Automate security questionnaire responses.",
    blurb: "Answer security questionnaires in minutes using your own approved knowledge.",
    hero: "Close the security review before it slows the deal",
    heroSub: "Paste or import any questionnaire. CertPath drafts answers grounded in your policies and controls, and flags what needs a human.",
    stat: { value: "81%", label: "faster completion" },
    sections: [
      { title: "Answers grounded in your program", body: "Drafts cite the policy or control they came from, so reviewers can verify in one click." },
      { title: "Works with any format", body: "Spreadsheets, portals or pasted questions: bring them in and keep the original structure." },
      { title: "Review and approve", body: "Nothing is sent until a teammate approves. Approved answers become reusable knowledge." },
    ],
    extras: [
      { title: "Answer library", body: "Every approved answer is stored and suggested the next time a similar question appears." },
      { title: "Confidence signals", body: "Low-confidence drafts are highlighted for subject-matter experts." },
      { title: "Sales hand-off", body: "Share a Trust Center link first and deflect many requests entirely." },
    ],
    quote: quote("Questionnaires used to block the quarter-end. Now sales answers them themselves.", "Evan Cho", "Director of Customer Assurance, Lumio"), learn,
  },
  {
    slug: "trust-center", name: "Trust Center", tagline: "Showcase your compliance status and documentation.",
    blurb: "Showcase your security posture in real time.",
    hero: "Prove your security before customers ask",
    heroSub: "Publish a branded, always-current page with your certifications, policies and live control status. Gate sensitive documents behind NDA.",
    stat: { value: "87%", label: "of reviews deflected" },
    sections: [
      { title: "Live control status", body: "Show the real-time pass rate of your controls instead of a stale PDF." },
      { title: "Gated documents", body: "Share SOC 2 reports and pen-test summaries after a click-through NDA, with an access log." },
      { title: "Your brand, your domain", body: "Customise the look and publish at trust.yourcompany.com." },
    ],
    extras: [
      { title: "Subprocessor list", body: "Keep a public vendor list that updates when your records do." },
      { title: "Request workflow", body: "Approve or deny access requests with a single click." },
      { title: "Visitor analytics", body: "See which prospects viewed which documents." },
    ],
    quote: quote("Our Trust Center answers the first ten questions before the call even starts.", "Hannah Weiss", "CTO, Ardent"), learn,
  },
  {
    slug: "audit", name: "Streamlined audits", tagline: "Automate audit prep and evidence collection.",
    blurb: "Plan, prepare and run audits in one workspace.",
    hero: "Audits without the scramble",
    heroSub: "Evidence is collected continuously, requests are pre-answered and your auditor works directly in CertPath.",
    sections: [
      { title: "Pre-built evidence requests", body: "Auditor requests are matched to evidence you already have." },
      { title: "Auditor workspace", body: "Auditors comment on controls and artifacts without email back-and-forth." },
      { title: "Issue tracking", body: "Findings become tasks with owners and due dates, closed with linked proof." },
    ],
    extras: [
      { title: "Point-in-time snapshots", body: "Freeze the state of your controls for the audit window." },
      { title: "Timeline view", body: "Know exactly what is due and when for every audit." },
      { title: "Auditor network", body: "Choose from vetted audit firms that already work in CertPath." },
    ],
    quote: quote("The audit window felt like a formality for the first time in our company's history.", "Rafael Ortiz", "Security Engineer, Pinecrest"), learn,
  },
  {
    slug: "customer-commitments", name: "Customer Commitments", tagline: "Centralize, track and act on every customer commitment.",
    blurb: "Never miss a promise you made to your customers.",
    hero: "Keep every promise you made in a contract",
    heroSub: "Extract security obligations from contracts, assign owners and track delivery against each commitment.",
    sections: [
      { title: "Extract obligations", body: "Upload a contract and surface the security clauses that bind your team." },
      { title: "Assign and track", body: "Give each commitment an owner, due date and linked evidence." },
      { title: "Report to customers", body: "Generate proof of fulfilment on request." },
    ],
    extras: [
      { title: "Renewal alerts", body: "Be warned before obligations renew or change." },
      { title: "Searchable repository", body: "Find any clause across every customer in seconds." },
      { title: "Control mapping", body: "Link commitments to the controls that satisfy them." },
    ],
    quote: quote("We finally know what we promised, to whom, and whether we delivered.", "Grace Lin", "General Counsel, Harbor"), learn,
  },
  {
    slug: "ai-governance", name: "AI Governance", tagline: "Govern AI as fast as you adopt it.",
    blurb: "Govern AI as fast as you adopt it.",
    hero: "Adopt AI with guardrails already in place",
    heroSub: "Inventory AI systems, assess their risk and prove responsible use against ISO 42001, the EU AI Act and NIST AI RMF.",
    sections: [
      { title: "AI system inventory", body: "Catalogue every model, tool and vendor that touches company or customer data." },
      { title: "Risk assessments", body: "Score each system for bias, privacy, safety and security risk." },
      { title: "Framework readiness", body: "Map your controls to ISO 42001, NIST AI RMF and the EU AI Act." },
    ],
    extras: [
      { title: "Acceptable-use policy", body: "Generate a policy and track employee acknowledgement." },
      { title: "Vendor AI reviews", body: "Assess the AI practices of third parties." },
      { title: "Model documentation", body: "Capture intended use, limitations and test results in one place." },
    ],
    quote: quote("We shipped our AI features with an audit trail on day one.", "Noor Ahmed", "Head of Trust, Vectra"), learn,
  },
  {
    slug: "ai", name: "CertPath AI", tagline: "Automate compliance and uncover insights with AI.",
    blurb: "Your 24/7 GRC engineer: drafting policies, answering questionnaires and calling out issues.",
    hero: "The CertPath Agent: your 24/7 GRC engineer",
    heroSub: "Draft policies, complete questionnaires, summarise vendors and explain failing tests, all grounded in your own data.",
    sections: [
      { title: "Policy drafting", body: "Describe your environment and receive a policy tailored to it, ready to review." },
      { title: "Questionnaire answers", body: "Responses cite the controls and policies they rely on." },
      { title: "Vendor summaries", body: "Turn a vendor's security documents into a short, structured risk summary." },
      { title: "Explain and fix", body: "Understand why a test failed and get the exact steps to resolve it." },
    ],
    extras: [
      { title: "Human in the loop", body: "Every AI output is a draft until someone approves it." },
      { title: "Usage controls", body: "Credits and limits keep costs predictable." },
      { title: "Private by design", body: "Your data is never used to train shared models." },
    ],
    quote: quote("It feels like hiring a compliance engineer who never sleeps.", "Jonas Berg", "Founder, Kitebase"), learn,
  },
  {
    slug: "trust-management-platform", name: "CertPath Platform", tagline: "Build and prove trust from a single, unified platform.",
    blurb: "Build and prove trust from a single, unified platform.",
    hero: "One platform for compliance, risk and proof",
    heroSub: "Everything your security team needs to build trust and everything your customers need to verify it.",
    sections: [
      { title: "Compliance", body: "Frameworks, controls, policies and evidence." },
      { title: "Risk", body: "Risk register, vendor reviews and AI governance." },
      { title: "Proof", body: "Trust Center, questionnaires and audit workspace." },
    ],
    extras: [
      { title: "Open API", body: "Query controls, tests and evidence from your own tooling." },
      { title: "400+ integrations", body: "Connect the systems you already run." },
      { title: "Enterprise controls", body: "Roles, audit logs and SSO-ready architecture." },
    ],
    quote: quote("One system instead of six. Our team doubled its output without adding headcount.", "Leah Park", "VP Engineering, Orbit"), learn,
  },
  {
    slug: "api", name: "CertPath API", tagline: "Build custom integrations and workflows.",
    blurb: "Build custom integrations and workflows.",
    hero: "Build on your compliance data",
    heroSub: "A REST API to query controls, tests and evidence, and to push custom data from your internal systems.",
    sections: [
      { title: "REST endpoints", body: "Read controls, tests, policies and risks with predictable JSON." },
      { title: "Webhooks", body: "Subscribe to failing-test and control-change events." },
      { title: "Custom resources", body: "Send data from tools we do not yet integrate with." },
    ],
    extras: [
      { title: "Scoped tokens", body: "Issue read-only or write tokens per integration." },
      { title: "Audit log", body: "Every API call is logged for review." },
      { title: "OpenAPI spec", body: "Generate clients in any language." },
    ],
    quote: quote("We wired failing tests straight into our incident tooling in an afternoon.", "Chris Duval", "Platform Lead, Quanta"), learn,
  },
];

const fw = (slug: string, name: string, tagline: string, why: string): Page => ({
  slug, name, tagline, blurb: tagline,
  hero: `The fast, trusted way to earn your ${name}`,
  heroSub: `${why} CertPath automates evidence, monitors your controls hourly and keeps you ready between audits.`,
  sections: [
    { title: `Automate ${name} from day one`, body: `Hundreds of automated tests and 400+ integrations give you a complete view of your ${name} posture.` },
    { title: `Customise ${name} to fit your organisation`, body: "Scope by product, team or region and let the Agent map controls and draft policies." },
    { title: "Stay compliant every day", body: "Continuous monitoring alerts you to drift and the Agent proposes the fix." },
    { title: "Framework mapping", body: `Reuse ${name} evidence across SOC 2, ISO 27001, HIPAA and GDPR.` },
  ],
  extras: [
    { title: "System description", body: "A pre-populated template built from the data already in your account." },
    { title: "Access reviews", body: "Review and certify who has access to sensitive systems." },
    { title: "Partner network", body: "Work with auditors who already operate inside CertPath." },
    { title: "Risk assessments", body: "Assign owners and due dates, then track mitigation." },
    { title: "Policy management", body: "Draft with AI and track employee acceptance." },
    { title: "Trust Center", body: "Share your report and posture with customers." },
  ],
  quote: quote(`CertPath turned ${name} from a project into a habit.`, "Samira Khan", "Security Lead, Meridian"), learn,
});

export const frameworks: Page[] = [
  fw("soc-2", "SOC 2", "Get audit-ready fast", "SOC 2 is the baseline proof of security that US buyers expect."),
  fw("iso-27001", "ISO 27001", "Secure global growth", "ISO 27001 shows an auditable information-security management system, especially to customers outside the US."),
  fw("hipaa", "HIPAA", "Secure protected health information", "HIPAA governs how healthcare providers and their vendors protect PHI."),
  fw("gdpr", "GDPR", "Protect EU personal data", "GDPR sets the rules for personal data of people in the EU."),
  fw("hitrust", "HITRUST", "Safeguard sensitive health data", "HITRUST provides a certifiable framework that harmonises healthcare requirements."),
  fw("usdp", "USDP", "Meet US state privacy laws", "US state privacy laws share common obligations for personal data."),
  fw("nist-ai-risk-management-framework", "NIST AI RMF", "Manage AI risk", "The NIST AI Risk Management Framework guides responsible AI design and use."),
  fw("iso-42001", "ISO 42001", "Demonstrate responsible AI governance", "ISO 42001 certifies an AI management system."),
  fw("fedramp", "FedRAMP", "Accelerate your path to ATO", "FedRAMP authorises cloud services for US federal agencies."),
  fw("cmmc", "CMMC", "Win defense contracts", "CMMC is required for contractors handling controlled unclassified information."),
  fw("cjis", "CJIS", "Protect criminal justice data", "CJIS sets security requirements for criminal justice information."),
  fw("nis2", "NIS2", "Meet EU cyber obligations", "NIS2 raises cybersecurity requirements for essential entities in the EU."),
  fw("dora", "DORA", "Strengthen digital operational resilience", "DORA requires financial entities in the EU to prove operational resilience."),
  fw("cps-234", "CPS 234", "Meet APRA expectations", "CPS 234 sets information-security duties for Australian regulated entities."),
  fw("eu-ai-act", "EU AI Act", "Prepare for AI regulation", "The EU AI Act classifies and regulates AI systems by risk."),
  fw("essential-eight", "Essential Eight", "Harden against common attacks", "The Essential Eight are baseline mitigations from the Australian Cyber Security Centre."),
  fw("cyber-essentials", "Cyber Essentials", "Earn UK baseline certification", "Cyber Essentials is a UK scheme that protects against common threats."),
  fw("cyber-risk-institute-profile", "CRI Profile", "Unify financial-sector controls", "The CRI Profile consolidates financial-sector cyber requirements."),
  fw("custom-frameworks", "Custom frameworks", "Bring your own standard", "Custom frameworks let you track any internal or customer-specific standard."),
];

export const solutions: Page[] = [
  { slug: "startup", name: "Startups", tagline: "Automate compliance so you can keep building.", blurb: "Startup founders needing SOC 2 yesterday, with no time and no budget to waste.",
    hero: "Build on trust", heroSub: "Start strong with CertPath as your 24/7 security engineer, using agents and automation to get audit-ready fast.",
    sections: [
      { title: "Speed up deals", body: "Unblock deals now and get audit-ready faster with pre-scoped controls and continuous monitoring." },
      { title: "Your compliance co-founder", body: "The Agent handles evidence, policies, reviews and audit prep around the clock." },
      { title: "Earn instant credibility", body: "Buyers recognise the platform, so security reviews clear faster." },
      { title: "Scale securely", body: "CertPath grows with you, connecting to new systems as you add them." }],
    extras: [
      { title: "Chat-native workflows", body: "Run CertPath from your editor, chat or command line." },
      { title: "Full REST API", body: "Query controls and evidence in code, not clicks." },
      { title: "Hourly testing", body: "Keep posture current with hourly control tests." },
      { title: "Custom automations", body: "Bring your own tests, frameworks and controls." }],
    quote: quote("CertPath got us SOC 2 Type I in six weeks, with one engineer part-time.", "Leo Martins", "Co-founder, Plainview"), learn },
  { slug: "mid-market", name: "Mid-market", tagline: "Expand your security and compliance program as you scale.", blurb: "Your risk doesn't stand still between audits.",
    hero: "Scale your program without scaling your headcount", heroSub: "Continuous monitoring shows gaps the moment they open, not the quarter after.",
    sections: [
      { title: "Multiple frameworks, one effort", body: "Cross-map controls so every new framework costs a fraction of the first." },
      { title: "Risk and vendors under control", body: "Track risk and third parties alongside compliance." },
      { title: "Customer assurance at scale", body: "Trust Center and questionnaire automation keep sales moving." }],
    extras: [
      { title: "Role-based access", body: "Control who sees what." }, { title: "Team workflows", body: "Assign, escalate and report." },
      { title: "Executive dashboards", body: "Show posture to leadership." }, { title: "Open API", body: "Integrate with internal tooling." }],
    quote: quote("We added two frameworks in a quarter without adding a hire.", "Imani Brooks", "Director of Security, Cobalt Freight"), learn },
  { slug: "enterprise", name: "Enterprise", tagline: "Gain a unified view of your compliance, security and trust workflows.", blurb: "Compliance, risk and proof where security leaders need them.",
    hero: "One view of trust across the enterprise", heroSub: "Unify compliance, risk and proof across business units, regions and frameworks.",
    sections: [
      { title: "Unified posture", body: "Roll up control health across every entity." },
      { title: "Governance at scale", body: "Delegate ownership while keeping central oversight." },
      { title: "Security and procurement", body: "Standardise vendor reviews across the business." }],
    extras: [
      { title: "Audit logs", body: "Immutable records of every change." }, { title: "Custom roles", body: "Granular permissions by team." },
      { title: "Dedicated support", body: "A named success manager." }, { title: "SSO-ready", body: "Designed for enterprise identity." }],
    quote: quote("A single pane of glass for fourteen entities and nine frameworks.", "Victor Almeida", "CISO, Landmark Group"), learn },
  { slug: "healthcare", name: "Healthcare", tagline: "Protect sensitive info more easily by automating HIPAA and HITRUST.", blurb: "Automate HIPAA and HITRUST.",
    hero: "Protect patient data with less paperwork", heroSub: "Automate HIPAA and HITRUST evidence, risk analysis and workforce training.",
    sections: [{ title: "HIPAA safeguards", body: "Administrative, physical and technical safeguards tracked as controls." }, { title: "BAA management", body: "Track business associates and their obligations." }, { title: "Risk analysis", body: "Document and update the required security risk analysis." }],
    extras: [{ title: "PHI inventory", body: "Know where PHI lives." }, { title: "Workforce training", body: "Assign and track HIPAA training." }, { title: "Breach readiness", body: "Rehearse and document response." }],
    quote: quote("HIPAA evidence used to live in binders. Now it's live in CertPath.", "Dr. Ana Reyes", "Compliance Officer, Clearwell Health"), learn },
  { slug: "government", name: "Government", tagline: "Proactively monitor emerging threats and automate security workflows.", blurb: "Monitor threats and automate security workflows.",
    hero: "Security automation for the public sector", heroSub: "FedRAMP, CMMC and CJIS readiness with continuous monitoring and clear evidence trails.",
    sections: [{ title: "Authorisation readiness", body: "Map controls to FedRAMP and CMMC baselines." }, { title: "Continuous monitoring", body: "Meet ongoing assessment obligations." }, { title: "Documented workflows", body: "Every action leaves an audit trail." }],
    extras: [{ title: "POA&M tracking", body: "Manage plans of action and milestones." }, { title: "Boundary scoping", body: "Define and document system boundaries." }, { title: "Evidence vault", body: "Store artifacts securely." }],
    quote: quote("Continuous monitoring turned our ATO renewal into routine maintenance.", "Col. R. Dunn (ret.)", "Programme Director, Fedwell"), learn },
  { slug: "fintech", name: "Fintech", tagline: "Stay ahead of evolving regulations and keep financial data secure with ease.", blurb: "Keep financial data secure with ease.",
    hero: "Stay ahead of financial regulation", heroSub: "SOC 2, PCI, DORA and CRI Profile controls in one place, with continuous evidence.",
    sections: [{ title: "Regulatory mapping", body: "See how one control satisfies multiple regulators." }, { title: "Third-party resilience", body: "Assess critical ICT providers." }, { title: "Customer assurance", body: "Respond to bank due-diligence faster." }],
    extras: [{ title: "PCI scoping", body: "Define cardholder-data environments." }, { title: "Incident tracking", body: "Meet reporting timelines." }, { title: "Board reporting", body: "Summarise risk for directors." }],
    quote: quote("Bank partners now ask for our Trust Center link first.", "Zara Mensah", "COO, Payloop"), learn },
  { slug: "aws", name: "AWS", tagline: "Continuous compliance for teams building with AWS", blurb: "Continuous compliance for teams building with AWS.",
    hero: "Compliance that understands your AWS account", heroSub: "Connect AWS in minutes and monitor IAM, S3, CloudTrail, VPC and more against every framework.",
    sections: [{ title: "Deep AWS tests", body: "Dozens of checks across IAM, storage, networking and logging." }, { title: "Multi-account support", body: "Monitor organisations with many accounts." }, { title: "Remediation guidance", body: "Console and CLI steps for each failing resource." }],
    extras: [{ title: "Infrastructure as code", body: "Fix issues in Terraform." }, { title: "Security Hub import", body: "Bring in existing findings." }, { title: "Cost-aware scans", body: "Read-only, low-overhead." }],
    quote: quote("Connecting AWS took ten minutes and surfaced six issues we'd missed.", "Theo Grant", "DevOps Lead, Skyline"), learn },
];

export const customers = [
  { slug: "northlane", name: "Northlane", quote: "CertPath paid for itself in the first week.", who: "Priya Raman, Head of Security", result: "Eliminated 10 spreadsheets" },
  { slug: "lumio", name: "Lumio", quote: "Questionnaires no longer block our quarter-end.", who: "Evan Cho, Customer Assurance", result: "Automated 93% of questionnaires" },
  { slug: "fieldstone", name: "Fieldstone", quote: "Security became a business enabler, a major cultural shift.", who: "Daniel Okafor, CISO", result: "20% faster deal cycles" },
  { slug: "pinecrest", name: "Pinecrest", quote: "Things used to live in spreadsheets and in people's heads.", who: "Rafael Ortiz, Security Engineer", result: "2,000 hrs. saved annually" },
  { slug: "tidewater", name: "Tidewater", quote: "Vendor reviews dropped from 40 days to under one week.", who: "Aisha Bello, GRC Manager", result: "Saved hundreds of thousands" },
  { slug: "kitebase", name: "Kitebase", quote: "It feels like hiring a compliance engineer who never sleeps.", who: "Jonas Berg, Founder", result: "SOC 2 in 6 weeks" },
];

export const integrationList = [
  "AWS", "Azure", "Google Cloud", "GitHub", "GitLab", "Okta", "Google Workspace", "Microsoft 365", "Slack", "Jira", "Linear", "Datadog",
  "CrowdStrike", "Jamf", "Snyk", "Wiz", "Rippling", "Gusto", "BambooHR", "Cloudflare", "MongoDB Atlas", "Stripe", "Notion", "Zendesk",
];

export const resources = {
  guides: [
    { title: "The SOC 2 compliance checklist", kind: "Checklist", body: "Every step from scoping to report, with owners and timing." },
    { title: "The ISO 27001 compliance checklist", kind: "Checklist", body: "Clause-by-clause guidance for first-time certifications." },
    { title: "HIPAA compliance guide", kind: "Guide", body: "Plain-language explanation of the Security Rule." },
    { title: "GDPR readiness workbook", kind: "Workbook", body: "Map your data flows and record your lawful bases." },
    { title: "Vendor risk playbook", kind: "Playbook", body: "Tiering, questionnaires and ongoing monitoring." },
    { title: "Trust Center best practices", kind: "Guide", body: "What to publish, what to gate, how to stay current." },
  ],
  blog: [
    { title: "Why continuous monitoring beats annual audits", kind: "Blog", body: "Point-in-time compliance hides drift. Here is what changes when tests run hourly." },
    { title: "Writing a policy people will actually read", kind: "Blog", body: "Four rules for policies that survive contact with an engineering team." },
    { title: "What your auditor wishes you knew", kind: "Blog", body: "Common evidence mistakes and how to avoid them." },
    { title: "Getting to SOC 2 Type II without a security hire", kind: "Blog", body: "A practical roadmap for lean teams." },
    { title: "AI in GRC: what to automate and what to keep human", kind: "Blog", body: "Drafts, summaries and where judgement still matters." },
    { title: "The real cost of security questionnaires", kind: "Blog", body: "A model for calculating deal-cycle drag." },
  ],
  events: [
    { title: "CertPath Live: the agentic trust launch", kind: "Event", body: "On-demand recap of our latest platform release." },
    { title: "Webinar: your first SOC 2", kind: "Webinar", body: "A 40-minute walk-through with an auditor." },
    { title: "Webinar: running vendor reviews at scale", kind: "Webinar", body: "Tiering, tooling and templates." },
  ],
};

export const company = {
  about: { title: "We help companies earn and prove trust", body: [
    "CertPath was founded on a simple belief: compliance should be a by-product of good engineering, not a quarterly fire drill.",
    "Our platform connects to the systems you already run, tests your controls every hour and gives you the evidence, workflows and AI assistance to stay audit-ready all year.",
    "We are a distributed team of security engineers, auditors and product builders who have run compliance programs from both sides of the table."],
    values: [
      { title: "Customers first", body: "We measure ourselves by the audits you pass and the deals you close." },
      { title: "Automate the boring parts", body: "Humans should spend time on judgement, not screenshots." },
      { title: "Be honest about limits", body: "We tell you what the product does, and what it doesn't." },
      { title: "Security is a feature", body: "We hold ourselves to the standard we help you reach." }] },
  security: { title: "How we protect your data", body: [
    "Customer data is isolated per organisation using row-level security enforced in the database.",
    "Evidence files are stored in private, access-controlled storage and are never publicly listed.",
    "Authentication, sessions and encryption in transit are provided by our infrastructure partner; secrets never reach the browser."],
    values: [
      { title: "Tenant isolation", body: "Row-level security on every customer table." }, { title: "Encrypted transport", body: "TLS everywhere." },
      { title: "Least privilege", body: "Server-only keys for sensitive operations." }, { title: "AI data handling", body: "Prompts contain only what you submit." }] },
  press: { title: "Press and news", body: ["Press enquiries: press@certpath.example. Brand assets are available on request."],
    values: [
      { title: "CertPath launches the agentic trust platform", body: "A single workspace for compliance, risk and proof." },
      { title: "CertPath adds AI governance frameworks", body: "ISO 42001, NIST AI RMF and the EU AI Act, supported at launch." },
      { title: "New Trust Center gating and analytics", body: "Share documents safely and see who looked." }] },
  careers: { title: "Join the team", body: ["We hire people who like making hard things simple. All roles are remote-friendly."],
    values: [
      { title: "Senior Full-stack Engineer", body: "Remote · Engineering" }, { title: "Security Compliance Specialist", body: "Remote · Customer Success" },
      { title: "Product Designer", body: "Remote · Design" }, { title: "Solutions Engineer", body: "Remote · Sales" }] },
};

export const plans = [
  { id: "starter", name: "Starter", price: 47, blurb: "For teams earning their first framework.",
    link: process.env.NEXT_PUBLIC_PAY_STARTER ?? "https://selar.com/47plan?currency=USD",
    limits: { frameworks: 1, aiCredits: 25, storageMb: 500 },
    features: ["1 framework (e.g. SOC 2)", "Hourly automated control tracking", "25 AI credits / month", "500 MB evidence storage", "Policy templates", "Email support"] },
  { id: "growth", name: "Growth", price: 57, popular: true, blurb: "For teams adding frameworks and customers.",
    link: process.env.NEXT_PUBLIC_PAY_GROWTH ?? "https://selar.com/57plan?currency=USD",
    limits: { frameworks: 3, aiCredits: 100, storageMb: 2000 },
    features: ["Up to 3 frameworks", "Risk register and vendor reviews", "100 AI credits / month", "2 GB evidence storage", "Trust Center page", "Questionnaire automation", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, blurb: "For programs running at full speed.",
    link: process.env.NEXT_PUBLIC_PAY_SCALE ?? "https://selar.com/97plan?currency=USD",
    limits: { frameworks: 99, aiCredits: 500, storageMb: 10000 },
    features: ["Unlimited frameworks", "Everything in Growth", "500 AI credits / month", "10 GB evidence storage", "Custom controls and frameworks", "API access", "Dedicated success manager"] },
] as const;

export const freeLimits = { frameworks: 1, aiCredits: 5, storageMb: 100 };

export const faqs = [
  { q: "Are these prices monthly?", a: "Yes, all plans are billed monthly through Selar and can be cancelled at any time." },
  { q: "How does my plan get activated after I pay?", a: "Payments are confirmed server-side. Once Selar confirms, your plan is activated; until then your account stays on the free tier. If you've paid and don't see it, use the 'I've paid' form in Billing and we'll verify it." },
  { q: "What are AI credits?", a: "One credit covers one AI action such as drafting a policy, answering a questionnaire item or summarising a vendor." },
  { q: "Can I switch plans?", a: "Yes. Pay for the new plan and it replaces the old one after confirmation." },
  { q: "Do you replace my auditor?", a: "No. CertPath prepares your evidence and connects you with independent auditors who issue the report." },
];

export const nav = {
  platform: products.filter((p) => ["automated-compliance", "grc", "personnel-access", "risk", "third-party-risk-management", "questionnaire-automation", "trust-center", "audit", "customer-commitments", "ai-governance", "ai"].includes(p.slug)),
  frameworksTop: frameworks.slice(0, 9),
};

export const findProduct = (slug: string) => products.find((p) => p.slug === slug) ?? frameworks.find((p) => p.slug === slug);
export const findSolution = (slug: string) => solutions.find((p) => p.slug === slug);
