import { FinalCta, SectionTitle } from "@/components/ui";
export const metadata = { title: "What's new" };
const log = [
  ["Agent-drafted policies", "Generate a first draft grounded in your stack and edit it in place."],
  ["Questionnaire automation", "Import questions, draft answers and approve them in one queue."],
  ["Trust Center publishing", "Publish a live page with control status and gated documents."],
  ["Risk register scoring", "Likelihood × impact scoring with a heat map."],
  ["Evidence vault", "Private file storage linked to controls."],
];
export default function New() {
  return (<><section className="container-x pt-20"><SectionTitle title="What's new in CertPath" /><ol className="mx-auto mt-12 max-w-[720px] space-y-4">{log.map(([t, d]) => (<li key={t} className="card p-6"><h2 className="display text-2xl">{t}</h2><p className="mt-1 text-ink2">{d}</p></li>))}</ol></section><FinalCta /></>);
}
