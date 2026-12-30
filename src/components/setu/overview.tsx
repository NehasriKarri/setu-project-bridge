import {
  ArrowRight,
  CheckCircle2,
  FileText,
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

  return (
    <div className="space-y-6">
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
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Confirmed requirements</p>
          <p className="mt-2 text-2xl font-semibold text-foreground">
            {countRequirements(project, "confirmed")}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Open questions</p>
          <p className="mt-2 text-2xl font-semibold text-foreground">{openQuestions}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Blueprint</p>
          <p className="mt-2 text-sm font-semibold text-foreground">
            {approved ? "Approved" : "In review"}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Milestone progress</p>
          <p className="mt-2 text-2xl font-semibold text-foreground">
            {approved ? `${progress}%` : "—"}
          </p>
        </div>
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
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
        <section className="rounded-xl border border-border bg-secondary/55 p-5 sm:p-6">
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
                    Track execution or raise a change request without losing the original blueprint.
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
