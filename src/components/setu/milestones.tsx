import { CalendarDays, CheckCircle2, Circle, LockKeyhole, PlayCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useWorkspace } from "@/lib/setu/workspace";
import { isBlueprintApproved, milestoneProgress } from "@/lib/setu/project-utils";
import type { MilestoneStatus, Project, Role } from "@/lib/setu/types";
import { EmptyState } from "./empty-state";

const columns: { status: MilestoneStatus; label: string }[] = [
  { status: "not_started", label: "Not started" },
  { status: "in_progress", label: "In progress" },
  { status: "done", label: "Done" },
];

function StatusIcon({ status }: { status: MilestoneStatus }) {
  if (status === "done")
    return <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />;
  if (status === "in_progress")
    return <PlayCircle className="h-4 w-4 text-primary" aria-hidden="true" />;
  return <Circle className="h-4 w-4 text-muted-foreground" aria-hidden="true" />;
}

export function MilestonesPanel({ project, role }: { project: Project; role: Role }) {
  const { updateMilestone } = useWorkspace();
  const approved = isBlueprintApproved(project);
  const progress = milestoneProgress(project);

  if (!approved) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">Execution</p>
          <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
            Approve the blueprint before starting tasks.
          </h1>
        </div>
        <EmptyState
          icon={<LockKeyhole className="h-5 w-5" aria-hidden="true" />}
          title="The milestone board is locked"
          description="Both the client and developer must approve the blueprint before execution tasks become available. This prevents an assumption from becoming work in progress."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">Execution</p>
          <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
            Track project milestones.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Tasks are visible to both roles.{" "}
            {role === "developer"
              ? "Update a task status as work moves."
              : "Your developer updates task statuses as work moves."}
          </p>
        </div>
        <div className="w-full max-w-xs rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Overall progress</span>
            <span className="font-semibold text-foreground">{progress}%</span>
          </div>
          <Progress
            value={progress}
            className="mt-3 bg-secondary"
            aria-label={`Milestone progress ${progress}%`}
          />
        </div>
      </div>
      {project.milestones.length === 0 ? (
        <EmptyState
          icon={<CalendarDays className="h-5 w-5" aria-hidden="true" />}
          title="No milestones yet"
          description="The blueprint is approved, but this demo project has no tasks yet. A future persistence-backed version can add milestone creation here."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {columns.map((column) => {
            const milestones = project.milestones.filter(
              (milestone) => milestone.status === column.status,
            );
            return (
              <section
                key={column.status}
                className="rounded-xl border border-border bg-card/60 p-3"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <StatusIcon status={column.status} /> {column.label}
                  </h2>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                    {milestones.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {milestones.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground">
                      No tasks here
                    </p>
                  ) : (
                    milestones.map((milestone) => (
                      <article
                        key={milestone.id}
                        className="rounded-lg border border-border bg-card p-4"
                      >
                        <h3 className="text-sm font-semibold leading-6 text-foreground">
                          {milestone.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {milestone.description}
                        </p>
                        <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                          {milestone.dueLabel}
                        </div>
                        {role === "developer" ? (
                          <Select
                            value={milestone.status}
                            onValueChange={(value) =>
                              updateMilestone(project.id, milestone.id, value as MilestoneStatus)
                            }
                          >
                            <SelectTrigger
                              className="mt-4 h-8 bg-background text-xs"
                              aria-label={`Status for ${milestone.title}`}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {columns.map((option) => (
                                <SelectItem key={option.status} value={option.status}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <p className="mt-4 text-xs font-medium text-muted-foreground">
                            {column.label}
                          </p>
                        )}
                      </article>
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
