import type { ReactNode } from "react";
import { FileSearch } from "lucide-react";
import { useWorkspace } from "@/lib/setu/workspace";
import type { Project, Role } from "@/lib/setu/types";
import { EmptyState } from "./empty-state";
import { EvidenceBadge } from "./evidence";
import { OverviewPanel } from "./overview";
import { RequestPanel } from "./request";
import { RequirementExplorer } from "./requirements";
import { QuestionsPanel } from "./questions";
import { BlueprintPanel } from "./blueprint";
import { MilestonesPanel } from "./milestones";
import { ChangesPanel } from "./changes";
import { PrivateNotesPanel } from "./private-notes";
import { WorkspaceShell, type WorkspaceTab } from "./workspace-shell";

function AnalysisPanel({ project }: { project: Project }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
          Developer review
        </p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
          Review the request and its evidence.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Review the client’s words, then ask questions about anything unclear or missing. A
          suggestion is never presented as a confirmed requirement.
        </p>
      </div>
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-foreground">Original client request</h2>
          <EvidenceBadge kind="original_request" />
        </div>
        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground/90">
          {project.originalRequest}
        </p>
      </section>
      <RequirementExplorer project={project} />
    </div>
  );
}

export function ProjectWorkspace({
  role,
  activeTab,
  onTabChange,
}: {
  role: Role;
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
}) {
  const { activeProject } = useWorkspace();

  if (!activeProject) {
    return (
      <WorkspaceShell role={role} activeTab={activeTab} onTabChange={onTabChange}>
        <EmptyState
          icon={<FileSearch className="h-5 w-5" aria-hidden="true" />}
          title="No project selected"
          description="Create a client request to start a shared project record."
        />
      </WorkspaceShell>
    );
  }

  let content: ReactNode;
  switch (activeTab) {
    case "overview":
      content = <OverviewPanel project={activeProject} role={role} onTabChange={onTabChange} />;
      break;
    case "request":
      content =
        role === "client" ? (
          <RequestPanel project={activeProject} onCreated={() => onTabChange("overview")} />
        ) : (
          <AnalysisPanel project={activeProject} />
        );
      break;
    case "analysis":
      content =
        role === "developer" ? (
          <AnalysisPanel project={activeProject} />
        ) : (
          <OverviewPanel project={activeProject} role={role} onTabChange={onTabChange} />
        );
      break;
    case "questions":
      content = <QuestionsPanel project={activeProject} role={role} />;
      break;
    case "blueprint":
      content = (
        <div className="space-y-12">
          <BlueprintPanel project={activeProject} role={role} />
          <div className="border-t border-border pt-10">
            <MilestonesPanel project={activeProject} role={role} />
          </div>
          <div className="border-t border-border pt-10">
            <ChangesPanel project={activeProject} role={role} />
          </div>
          {role === "developer" && (
            <div className="border-t border-border pt-10">
              <PrivateNotesPanel project={activeProject} />
            </div>
          )}
        </div>
      );
      break;
    case "milestones":
      content = <MilestonesPanel project={activeProject} role={role} />;
      break;
    case "changes":
      content = <ChangesPanel project={activeProject} role={role} />;
      break;
    case "notes":
      content =
        role === "developer" ? (
          <PrivateNotesPanel project={activeProject} />
        ) : (
          <OverviewPanel project={activeProject} role={role} onTabChange={onTabChange} />
        );
      break;
  }

  return (
    <WorkspaceShell role={role} activeTab={activeTab} onTabChange={onTabChange}>
      {content}
    </WorkspaceShell>
  );
}
