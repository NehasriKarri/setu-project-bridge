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
  { id: "overview", label: "Overview" },
  { id: "request", label: "My request" },
  { id: "questions", label: "Questions" },
  { id: "blueprint", label: "Blueprint" },
  { id: "milestones", label: "Milestones" },
  { id: "changes", label: "Changes" },
];

const developerTabs: { id: WorkspaceTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "analysis", label: "Request analysis" },
  { id: "questions", label: "Questions" },
  { id: "blueprint", label: "Blueprint" },
  { id: "milestones", label: "Milestones" },
  { id: "changes", label: "Changes" },
  { id: "notes", label: "Private notes" },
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
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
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

      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside className="border-b border-border/80 bg-secondary/25 p-4 sm:p-6 lg:sticky lg:top-[81px] lg:h-[calc(100vh-81px)] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-7">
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
                    "min-w-56 rounded-2xl border p-4 text-left transition-all lg:min-w-0 lg:w-full",
                    selected
                      ? "border-primary/45 bg-card shadow-sm ring-1 ring-primary/10"
                      : "border-border/80 bg-card/65 hover:border-primary/35 hover:bg-card",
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

        <main className="min-w-0 p-4 sm:p-7 lg:p-10">
          <div className="mb-7 flex items-start gap-3 rounded-2xl border border-accent/80 bg-accent/35 px-4 py-3.5 text-sm leading-6 text-accent-foreground sm:px-5">
            <strong className="font-semibold">Demo mode:</strong> role switching is a convenience,
            not authentication. Changes are local to this session; no database or live AI is
            connected.
          </div>
          <nav
            className="mb-8 overflow-x-auto rounded-2xl border border-border/80 bg-card/70 p-2 shadow-sm"
            aria-label={`${role} workspace navigation`}
          >
            <div className="flex min-w-max gap-1.5" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    "relative rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-foreground text-background shadow-sm"
                      : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="sr-only">Selected</span>
                  )}
                </button>
              ))}
            </div>
          </nav>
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
