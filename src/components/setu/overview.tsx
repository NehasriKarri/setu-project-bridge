import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  FileText,
  ListChecks,
  MessageCircleQuestion,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  countRequirements,
  isBlueprintApproved,
  milestoneProgress,
  projectPhase,
} from "@/lib/setu/project-utils";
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
  const progress = milestoneProgress(project);
  const confirmed = countRequirements(project, "confirmed");
  const unclear = countRequirements(project, "unclear");
  const missing = countRequirements(project, "missing");

  const nextTab: WorkspaceTab =
    openQuestions > 0 ? "questions" : approved ? "milestones" : "blueprint";

  const nextTitle =
    openQuestions > 0
      ? "A few things need a decision."
      : approved
        ? "The plan is agreed. Time to move."
        : "Make sure the plan says what you mean.";

  const nextDescription =
    openQuestions > 0
      ? "Resolve the open questions before the project moves forward. Client answers stay visible as their own evidence."
      : approved
        ? "The shared blueprint is approved. Keep track of progress and record any new scope separately."
        : "Review the scope and the evidence behind it together before work begins.";

  const evidenceItems = [
    { label: "Confirmed", value: confirmed, color: "#365B43" },
    { label: "Unclear", value: unclear, color: "#76501B" },
    { label: "Missing", value: missing, color: "#A4533D" },
  ];

  return (
    <div className="space-y-8">
      <section className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#382B36] px-5 py-7 text-[#F7F2E9] shadow-[0_16px_40px_rgba(56,43,54,0.12)] sm:px-9 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border border-[#D7B56D]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 top-0 h-44 w-44 rounded-full border border-[#D7B56D]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-24 h-24 w-24 rotate-12 border border-[#D58A6C]/25"
        />
        <div className="relative max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E6B69F]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {role === "client"
              ? "Your project, clearly understood"
              : "A clearer start for the whole team"}
          </div>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-[1.04] tracking-[-0.025em] sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#F0E5DD] sm:text-base">
            A shared place for the request, the questions and the decisions — before they turn into
            work.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#E6B69F]/35 bg-[#F7F2E9]/10 px-3 py-1.5 text-xs text-[#F7F2E9]">
              {projectPhase(project)}
            </span>
            <span className="text-xs text-[#D7C7C5]">
              {project.clientOrganisation} · {project.clientName} + {project.developerName}
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative overflow-hidden rounded-2xl border border-[#D8C7B8] bg-[#FFFDF8] p-5 shadow-[0_8px_24px_rgba(56,43,54,0.045)] sm:p-6">
          <div className="absolute right-5 top-5 -rotate-6 rounded-sm bg-[#E8D4A8] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4B3A2B]">
            Next up
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A4533D]">
            A useful next step
          </p>
          <h2 className="mt-8 max-w-md font-display text-3xl leading-tight text-[#382B36]">
            {nextTitle}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-[#625A5D]">{nextDescription}</p>
          <Button
            onClick={() => onTabChange(nextTab)}
            className="mt-6 bg-[#A4533D] text-white hover:bg-[#88432F]"
          >
            {openQuestions > 0
              ? "Open clarifications"
              : approved
                ? "View milestones"
                : "Review project plan"}
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="rounded-2xl border border-[#D8C7B8] bg-[#EEE5DA] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl text-[#382B36]">At a glance</h2>
            <span className="text-xs text-[#625A5D]">Evidence status</span>
          </div>
          <div className="mt-5 space-y-4">
            {evidenceItems.map((item) => {
              const width = project.requirements.length
                ? (item.value / project.requirements.length) * 100
                : 0;
              return (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-[#382B36]">{item.label}</span>
                    <span className="font-semibold tabular-nums text-[#382B36]">{item.value}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#D8C7B8]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${width}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 border-t border-[#D8C7B8] pt-4">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-medium text-[#382B36]">Milestone progress</span>
              <span className="font-semibold tabular-nums text-[#382B36]">
                {approved ? `${progress}%` : "Unlocks after approval"}
              </span>
            </div>
            {approved && (
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#D8C7B8]">
                <div
                  className="h-full rounded-full bg-[#365B43] transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
          <p className="mt-4 text-xs leading-5 text-[#625A5D]">
            A requirement only becomes confirmed when there is supporting evidence or a clear client
            answer.
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="relative rounded-2xl border border-[#D8C7B8] bg-[#FFFDF8] p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-8 top-0 border-l border-[#DCA99A]/55"
          />
          <div className="relative pl-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#A4533D]" aria-hidden="true" />
                <h2 className="font-semibold text-[#382B36]">
                  {role === "client" ? "Your original request" : "Original client request"}
                </h2>
              </div>
              <EvidenceBadge kind="original_request" />
            </div>
            <p className="mt-4 line-clamp-4 whitespace-pre-wrap font-display text-lg leading-8 text-[#4C4148]">
              {project.originalRequest}
            </p>
            <Button
              variant="link"
              className="mt-3 h-auto px-0 text-[#A4533D]"
              onClick={() => onTabChange(role === "client" ? "request" : "analysis")}
            >
              {role === "client" ? "Read the full request" : "Review the source evidence"}
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#C8D2C1] bg-[#E8EDE4] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            {approved ? (
              <CheckCircle2 className="h-5 w-5 text-[#365B43]" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-5 w-5 text-[#365B43]" aria-hidden="true" />
            )}
            <h2 className="font-display text-2xl text-[#304633]">The shared record</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#40533E]">
            {approved
              ? "Both sides have approved the current blueprint. Any new scope should be recorded as a separate change."
              : "Requests, client answers and developer suggestions stay labelled, so an assumption cannot quietly become an agreement."}
          </p>
          <div className="mt-5 flex items-center gap-2 border-t border-[#C8D2C1] pt-4 text-sm font-medium text-[#304633]">
            <MessageCircleQuestion className="h-4 w-4 shrink-0" aria-hidden="true" />
            {openQuestions}{" "}
            {openQuestions === 1 ? "question awaiting an answer" : "questions awaiting answers"}
          </div>

          <div className="mt-5 space-y-4 border-t border-[#C8D2C1] pt-4">
            {!approved && (
              <div className="flex gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#365B43]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-[#304633]">
                    Review the blueprint together
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#40533E]">
                    Both roles need to make an explicit approval decision.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0 text-[#365B43]"
                    onClick={() => onTabChange("blueprint")}
                  >
                    Open blueprint <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}

            {openQuestions > 0 && (
              <div className={`flex gap-3 ${!approved ? "border-t border-[#C8D2C1] pt-4" : ""}`}>
                <MessageCircleQuestion
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A4533D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-[#304633]">
                    {openQuestions} {openQuestions === 1 ? "question" : "questions"} need attention
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#40533E]">
                    Keep answers separate from the original request.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0 text-[#365B43]"
                    onClick={() => onTabChange("questions")}
                  >
                    Open questions <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}

            {approved && (
              <div
                className={`flex gap-3 ${openQuestions > 0 ? "border-t border-[#C8D2C1] pt-4" : ""}`}
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#365B43]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-[#304633]">The agreement is in place</p>
                  <p className="mt-1 text-sm leading-6 text-[#40533E]">
                    View milestones or add a change request without editing the approved blueprint.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0 text-[#365B43]"
                    onClick={() => onTabChange("milestones")}
                  >
                    View milestones <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
