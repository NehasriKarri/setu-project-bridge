import { ArrowRight, CheckCircle2, FileText, MessageCircleQuestion, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { countRequirements, isBlueprintApproved, projectPhase } from "@/lib/setu/project-utils";
import type { Project, Role } from "@/lib/setu/types";
import type { WorkspaceTab } from "./workspace-shell";
import { EvidenceBadge } from "./evidence";

export function OverviewPanel({
  project,
  role,
  onTabChange,
}: {
  project: Project;
  role: Role;
  onTabChange: (tab: WorkspaceTab) => void;
}) {
  const openQuestions = project.questions.filter((question) => !question.answer).length;
  const approved = isBlueprintApproved(project);
  const confirmed = countRequirements(project, "confirmed");
  const unclear = countRequirements(project, "unclear");
  const missing = countRequirements(project, "missing");
  const nextTab: WorkspaceTab = openQuestions > 0 ? "questions" : "blueprint";
  const nextTitle = openQuestions > 0 ? "Resolve the open questions" : approved ? "Review project milestones" : "Review the shared project plan";
  const nextDescription = openQuestions > 0
    ? "A clear client answer can turn an open item into a confirmed requirement, while keeping the answer as separate evidence."
    : "Check the scope and its evidence together before work moves ahead.";

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {role === "client" ? "Client workspace" : "Developer workspace"}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-foreground sm:text-5xl">{project.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{project.clientOrganisation} · {project.clientName} and {project.developerName}</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          {projectPhase(project)}
        </span>
      </div>

      <section className="rounded-2xl border border-[#D8C7B8] bg-[#382B36] p-5 text-[#F7F2E9] shadow-sm sm:p-7">
        <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E6B69F]">Your next step</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl">{nextTitle}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#F0E5DD]">{nextDescription}</p>
          </div>
          <Button onClick={() => onTabChange(approved && openQuestions === 0 ? "milestones" : nextTab)} className="w-full bg-[#A4533D] text-white hover:bg-[#88432F] sm:w-auto">
            {approved && openQuestions === 0 ? "View milestones" : openQuestions > 0 ? "Open clarifications" : "Open project plan"}
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <section aria-label="Project status" className="grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { label: "Confirmed", value: confirmed, note: "Supported by evidence" },
          { label: "Unclear", value: unclear, note: "Needs a decision" },
          { label: "Missing", value: missing, note: "Not in the request" },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-border bg-card p-3.5 sm:p-4">
            <p className="text-2xl font-semibold tabular-nums text-foreground">{item.value}</p>
            <p className="mt-1 text-sm font-semibold text-foreground">{item.label}</p>
            <p className="mt-1 hidden text-xs text-muted-foreground sm:block">{item.note}</p>
          </div>
        ))}
      </section>

      <div className="grid items-start gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="font-semibold text-foreground">{role === "client" ? "Your original request" : "Original client request"}</h2>
            </div>
            <EvidenceBadge kind="original_request" />
          </div>
          <p className="mt-4 line-clamp-5 whitespace-pre-wrap text-sm leading-7 text-foreground/85">{project.originalRequest}</p>
          <Button variant="link" className="mt-3 h-auto px-0" onClick={() => onTabChange(role === "client" ? "request" : "analysis")}>
            Read the full request <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </section>
        <section className="rounded-2xl border border-[#D8C7B8] bg-[#F0E9DF] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            {approved ? <CheckCircle2 className="h-5 w-5 text-[#365B43]" aria-hidden="true" /> : <ShieldCheck className="h-5 w-5 text-[#382B36]" aria-hidden="true" />}
            <h2 className="font-semibold text-[#29272A]">Shared project record</h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-[#51494B]">
            {approved ? "Both sides have approved the current blueprint. New scope changes should be recorded separately." : "Requests, client answers and developer suggestions stay labelled so assumptions are not mistaken for agreement."}
          </p>
          <div className="mt-4 flex items-center gap-2 border-t border-[#D8C7B8] pt-4 text-sm text-[#382B36]">
            <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
            <span>{openQuestions} {openQuestions === 1 ? "question is" : "questions are"} awaiting an answer</span>
          </div>
        </section>
      </div>
    </div>
  );
}
