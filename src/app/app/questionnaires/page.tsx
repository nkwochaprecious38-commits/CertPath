import { getCtx, type ReadyCtx } from "@/lib/app";
import { ActionForm, Confirm, AiButton } from "@/components/app-client";
import { createQuestionnaire, deleteRow } from "../actions";
import { AnswerEditor } from "./answer";
export const metadata = { title: "Questionnaires" };

export default async function Questionnaires() {
  const ctx = (await getCtx()) as ReadyCtx;
  const [{ data: qn }, { data: qs }] = await Promise.all([
    ctx.sb.from("cp_questionnaires").select("*").eq("org_id", ctx.org.id).order("created_at", { ascending: false }),
    ctx.sb.from("cp_questions").select("*").eq("org_id", ctx.org.id).order("position"),
  ]);
  return (
    <div className="space-y-8">
      <div><h1 className="text-[36px]">Questionnaire automation</h1><p className="text-ink2">AI drafts answers from your controls and published policies. Drafting a questionnaire costs 5 credits. Nothing is final until you approve it.</p></div>
      <section className="card p-6"><h2 className="font-semibold">Import a questionnaire</h2>
        <ActionForm action={createQuestionnaire} submit="Create" className="mt-3 space-y-3"><div className="grid gap-3 md:grid-cols-2"><input className="input" name="name" placeholder="Name (e.g. Acme vendor assessment)" required /><input className="input" name="requester" placeholder="Requested by" /></div>
          <textarea className="input" name="questions" rows={6} placeholder="Paste questions, one per line" required /></ActionForm></section>
      {(qn ?? []).map((q) => {
        const list = (qs ?? []).filter((x) => x.questionnaire_id === q.id); const open = list.filter((x) => x.status === "unanswered").length; const ok = list.filter((x) => x.status === "approved").length;
        return (<section key={q.id} className="card p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="display text-2xl">{q.name}</h2><p className="text-sm text-mute">{ok}/{list.length} approved · {open} unanswered</p></div>
          <div className="flex items-center gap-4">{open > 0 && <AiButton label={`Draft ${open} answers`} body={{ kind: "questionnaire", questionnaireId: q.id }} />}<Confirm onConfirm={deleteRow.bind(null, "cp_questionnaires", q.id, "/app/questionnaires")} /></div></div>
          <ol className="mt-5 space-y-4">{list.map((x, i) => <li key={x.id}><p className="text-sm font-semibold">{i + 1}. {x.question}</p><AnswerEditor id={x.id} answer={x.answer ?? ""} status={x.status} /></li>)}</ol></section>);
      })}
    </div>
  );
}
