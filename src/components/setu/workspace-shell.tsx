import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, CircleDot, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "@/lib/setu/workspace";
import { projectPhase } from "@/lib/setu/project-utils";
import type { Role } from "@/lib/setu/types";
import { cn } from "@/lib/utils";
import { SetuLogo } from "./logo";
import { RoleSwitch } from "./role-switch";

export type WorkspaceTab =
  | "overview"
  | "request"
  | "analysis"
  | "questions"
  | "blueprint"
  | "milestones"
  | "changes"
  | "notes";

const clientTabs: { id: WorkspaceTab; label: string }[] = [
  { id: "overview", label: "Home" },
  { id: "request", label: "Project request" },
  { id: "questions", label: "Clarifications" },
  { id: "blueprint", label: "Project plan" },
];

const developerTabs: { id: WorkspaceTab; label: string }[] = [
  { id: "overview", label: "Home" },
  { id: "analysis", label: "Project request" },
  { id: "questions", label: "Clarifications" },
  { id: "blueprint", label: "Project plan" },
];

export function WorkspaceShell({
  role,
  activeTab,
  onTabChange,
  children,
}: {
  role: Role;
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  children: ReactNode;
}) {
  const { projects, activeProject, activeProjectId, selectProject, resetDemo } = useWorkspace();
  const tabs = role === "client" ? clientTabs : developerTabs;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" aria-label="SETU home">
              <SetuLogo />
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground lg:hidden">
              <CircleDot className="h-3 w-3" aria-hidden="true" /> Demo
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs text-muted-foreground lg:inline-flex">
              <CircleDot className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Demo workspace · session only
            </span>
            <RoleSwitch role={role} />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="border-b border-border bg-card/40 p-4 sm:p-6 lg:min-h-[calc(100vh-81px)] lg:border-b-0 lg:border-r lg:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {role === "client" ? "Your projects" : "Incoming requests"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">One shared project record</p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Reset demo data"
              title="Reset demo data"
              onClick={() => {
                resetDemo();
                onTabChange("overview");
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {projects.map((project) => {
              const selected = project.id === activeProjectId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => selectProject(project.id)}
                  aria-pressed={selected}
                  className={cn(
                    "min-w-56 rounded-xl border p-3.5 text-left transition-colors lg:min-w-0 lg:w-full",
                    selected
                      ? "border-primary/40 bg-primary/10"
                      : "border-border bg-card hover:border-primary/30 hover:bg-secondary/60",
                  )}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="min-w-0 truncate text-sm font-semibold text-foreground">
                      {project.name}
                    </span>
                    {selected && (
                      <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    )}
                  </span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">
                    {project.clientOrganisation}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {projectPhase(project)}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 hidden rounded-xl border border-border bg-background/70 p-4 lg:block">
            <p className="text-xs font-semibold text-foreground">Why evidence is shown</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              SETU keeps requests, answers, suggestions and edits visible as separate evidence.
            </p>
          </div>
          {activeProject && (
            <div className="mt-6 hidden items-center gap-2 text-xs text-muted-foreground lg:flex">
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Viewing {activeProject.name}</span>
            </div>
          )}
        </aside>

        <main className="min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="mb-6 rounded-xl border border-accent bg-accent/35 px-4 py-3 text-sm text-accent-foreground">
            <strong className="font-semibold">Demo mode:</strong> role switching is a convenience,
            not authentication. Changes are local to this session; no database or live AI is
            connected.
          </div>
          <nav
            className="mb-7 overflow-x-auto border-b border-border"
            aria-label={`${role} workspace navigation`}
          >
            <div className="flex min-w-max gap-1" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    "relative px-3 py-3 text-sm font-medium transition-colors first:pl-0",
                    activeTab === tab.id
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute inset-x-3 bottom-0 h-0.5 bg-primary first:left-0" />
                  )}
                </button>
              ))}
            </div>
          </nav>
          {(activeTab === "blueprint" ||
            activeTab === "milestones" ||
            activeTab === "changes" ||
            activeTab === "notes") && (
            <div
              className="mb-6 flex flex-wrap items-center gap-2 border-b border-border/70 pb-4"
              aria-label="More project tools"
            >
              <span className="mr-1 text-xs font-medium text-muted-foreground">Project tools</span>
              <button
                type="button"
                onClick={() => onTabChange("milestones")}
                aria-current={activeTab === "milestones" ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  activeTab === "milestones"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent",
                )}
              >
                Milestones
              </button>
              <button
                type="button"
                onClick={() => onTabChange("changes")}
                aria-current={activeTab === "changes" ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  activeTab === "changes"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent",
                )}
              >
                Change requests
              </button>
              {role === "developer" && (
                <button
                  type="button"
                  onClick={() => onTabChange("notes")}
                  aria-current={activeTab === "notes" ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                    activeTab === "notes"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-accent",
                  )}
                >
                  Private notes · developer
                </button>
              )}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}

export function parseWorkspaceTab(value: string | undefined): WorkspaceTab {
  switch (value) {
    case "request":
    case "analysis":
    case "questions":
    case "blueprint":
    case "milestones":
    case "changes":
    case "notes":
      return value;
    default:
      return "overview";
  }
}
