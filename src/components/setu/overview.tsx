import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MessageCircleQuestion,
  ShieldCheck,
  CircleHelp,
  ListChecks,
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
            {role === "client" ? "Client portal" : "Developer portal"}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-foreground sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {project.clientOrganisation} · {project.clientName} with {project.developerName}
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />{" "}
          {projectPhase(project)}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <div className="relative overflow-hidden rounded-2xl border border-success/20 bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Confirmed requirements</p>
            <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
          </div>
          <p className="mt-4 font-display text-4xl leading-none text-foreground">
            {countRequirements(project, "confirmed")}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">Backed by source evidence</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-warning/20 bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Open questions</p>
            <CircleHelp className="h-4 w-4 text-warning" aria-hidden="true" />
          </div>
          <p className="mt-4 font-display text-4xl leading-none text-foreground">{openQuestions}</p>
          <p className="mt-2 text-[11px] text-muted-foreground">Waiting for clarification</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">Blueprint status</p>
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
          </div>
          <p className="mt-4 font-display text-3xl leading-none text-foreground">
            {approved ? "Approved" : "In review"}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">Both roles decide separately</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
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
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
          <div className="flex items-center justify-between gap-3">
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
            {role === "client" ? "Open request detail" : "Review evidence"}{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </section>
        <section className="rounded-2xl border border-border bg-secondary/55 p-5 sm:p-7">
          <h2 className="font-semibold text-foreground">Next useful step</h2>
          <div className="mt-4 space-y-4">
            {!approved && (
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Review the blueprint together
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Both roles need to make an explicit approval decision.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0"
                    onClick={() => onTabChange("blueprint")}
                  >
                    Open blueprint <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}
            {openQuestions > 0 && (
              <div className="flex gap-3 border-t border-border/70 pt-4">
                <MessageCircleQuestion
                  className="mt-0.5 h-5 w-5 shrink-0 text-warning"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {openQuestions} {openQuestions === 1 ? "question" : "questions"} need attention
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Keep answers separate from the original request.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0"
                    onClick={() => onTabChange("questions")}
                  >
                    Open questions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}
            {approved && (
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-foreground">The agreement is in place</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    View milestones or add a change request without editing the approved blueprint.
                  </p>
                  <Button
                    variant="link"
                    className="mt-2 h-auto px-0"
                    onClick={() => onTabChange("milestones")}
                  >
                    View milestones <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
