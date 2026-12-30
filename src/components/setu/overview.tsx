import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  FileText,
  ListChecks,
  MessageCircleQuestion,
  ShieldCheck,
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

  const nextTab: WorkspaceTab =
    openQuestions > 0 ? "questions" : approved ? "milestones" : "blueprint";

  const nextTitle =
    openQuestions > 0
      ? "Resolve the open questions"
      : approved
        ? "Review project milestones"
        : "Review the shared project plan";

  const nextDescription =
    openQuestions > 0
      ? "A clear client answer can turn an open item into a confirmed requirement, while keeping the answer as separate evidence."
      : approved
        ? "The shared blueprint is approved. Keep track of progress and record any new scope separately."
        : "Check the scope and its evidence together before work moves ahead.";

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {role === "client" ? "Client workspace" : "Developer workspace"}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-foreground sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {project.clientOrganisation} · {project.clientName} and {project.developerName}
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          {projectPhase(project)}
        </span>
      </div>

      <section className="rounded-2xl border border-[#D8C7B8] bg-[#382B36] p-5 text-[#F7F2E9] shadow-sm sm:p-7">
        <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E6B69F]">
              Your next step
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl">{nextTitle}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#F0E5DD]">{nextDescription}</p>
          </div>
          <Button
            onClick={() => onTabChange(nextTab)}
            className="w-full bg-[#A4533D] text-white hover:bg-[#88432F] sm:w-auto"
          >
            {openQuestions > 0
              ? "Open clarifications"
              : approved
                ? "View milestones"
                : "Open project plan"}
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <section aria-label="Project status" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <div className="rounded-2xl border border-success/20 bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Confirmed requirements</p>
            <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
          </div>
          <p className="mt-4 font-display text-4xl leading-none text-foreground">
            {countRequirements(project, "confirmed")}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">Backed by source evidence</p>
        </div>

        <div className="rounded-2xl border border-warning/20 bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Open questions</p>
            <CircleHelp className="h-4 w-4 text-warning" aria-hidden="true" />
          </div>
          <p className="mt-4 font-display text-4xl leading-none text-foreground">{openQuestions}</p>
          <p className="mt-2 text-[11px] text-muted-foreground">Waiting for clarification</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Blueprint status</p>
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
          </div>
          <p className="mt-4 font-display text-3xl leading-none text-foreground">
            {approved ? "Approved" : "In review"}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">Both roles decide separately</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Milestone progress</p>
            <ListChecks className="h-4 w-4 text-primary" aria-hidden="true" />
          </div>
          <p className="mt-4 font-display text-4xl leading-none text-foreground">
            {approved ? `${progress}%` : "—"}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {approved ? "Work in progress" : "Unlocks after approval"}
          </p>
        </div>
      </section>

      <div className="grid items-start gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="font-semibold text-foreground">
                {role === "client" ? "Your original request" : "Incoming client request"}
              </h2>
            </div>
            <EvidenceBadge kind="original_request" />
          </div>

          <p className="mt-4 line-clamp-5 whitespace-pre-wrap text-sm leading-7 text-foreground/85">
            {project.originalRequest}
          </p>

          <Button
            variant="link"
            className="mt-4 h-auto px-0"
            onClick={() => onTabChange(role === "client" ? "request" : "analysis")}
          >
            {role === "client" ? "Open request detail" : "Review evidence"}
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Button>
        </section>

        <section className="rounded-2xl border border-[#D8C7B8] bg-[#F0E9DF] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            {approved ? (
              <CheckCircle2 className="h-5 w-5 text-[#365B43]" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-5 w-5 text-[#382B36]" aria-hidden="true" />
            )}
            <h2 className="font-semibold text-[#29272A]">Shared project record</h2>
          </div>

          <p className="mt-2 text-sm leading-6 text-[#51494B]">
            {approved
              ? "Both sides have approved the current blueprint. New scope changes should be recorded separately."
              : "Requests, client answers and developer suggestions stay labelled so assumptions are not mistaken for agreement."}
          </p>

          <div className="mt-4 flex items-center gap-2 border-t border-[#D8C7B8] pt-4 text-sm text-[#382B36]">
            <MessageCircleQuestion className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {openQuestions} {openQuestions === 1 ? "question is" : "questions are"} awaiting an
              answer
            </span>
          </div>

          <div className="mt-5 space-y-4 border-t border-[#D8C7B8] pt-4">
            {!approved && (
              <div className="flex gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#382B36]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-[#29272A]">
                    Review the blueprint together
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#51494B]">
                    Both roles need to make an explicit approval decision.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0 text-[#88432F]"
                    onClick={() => onTabChange("blueprint")}
                  >
                    Open blueprint
                    <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}

            {openQuestions > 0 && (
              <div className={`flex gap-3 ${!approved ? "border-t border-[#D8C7B8] pt-4" : ""}`}>
                <MessageCircleQuestion
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A4533D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-[#29272A]">
                    {openQuestions} {openQuestions === 1 ? "question" : "questions"} need attention
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#51494B]">
                    Keep answers separate from the original request.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0 text-[#88432F]"
                    onClick={() => onTabChange("questions")}
                  >
                    Open questions
                    <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}

            {approved && (
              <div
                className={`flex gap-3 ${openQuestions > 0 ? "border-t border-[#D8C7B8] pt-4" : ""}`}
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#365B43]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-[#29272A]">The agreement is in place</p>
                  <p className="mt-1 text-sm leading-6 text-[#51494B]">
                    View milestones or add a change request without editing the approved blueprint.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0 text-[#88432F]"
                    onClick={() => onTabChange("milestones")}
                  >
                    View milestones
                    <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
