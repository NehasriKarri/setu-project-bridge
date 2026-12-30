import { CircleHelp, FileQuestion, ShieldCheck } from "lucide-react";
import { EvidenceQuote, NoEvidenceBadge, RequirementStatusBadge } from "./evidence";
import { EmptyState } from "./empty-state";
import type { Project, Requirement, RequirementStatus } from "@/lib/setu/types";
import { countRequirements } from "@/lib/setu/project-utils";

export function RequirementCard({ requirement }: { requirement: Requirement }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-semibold leading-6 text-foreground">{requirement.title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{requirement.detail}</p>
        </div>
        <RequirementStatusBadge status={requirement.status} />
      </div>
      <div className="mt-4 space-y-3">
        {requirement.evidence.length > 0 ? (
          requirement.evidence.map((evidence) => (
            <EvidenceQuote key={evidence.id} evidence={evidence} />
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-border bg-background/60 p-3">
            <NoEvidenceBadge />
            <p className="mt-2 text-sm italic leading-6 text-muted-foreground">
              No source quote available. This is a missing piece of information, not a confirmed
              requirement.
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

function RequirementGroup({
  status,
  requirements,
}: {
  status: RequirementStatus;
  requirements: Requirement[];
}) {
  if (requirements.length === 0) return null;
  const labels: Record<RequirementStatus, string> = {
    confirmed: "Confirmed by the available evidence",
    unclear: "Needs a client decision",
    missing: "Not stated yet",
  };
  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        {status === "confirmed" && (
          <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" />
        )}
        {status === "unclear" && <CircleHelp className="h-4 w-4 text-warning" aria-hidden="true" />}
        {status === "missing" && (
          <FileQuestion className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        )}
        <h3 className="text-sm font-semibold text-foreground">{labels[status]}</h3>
        <span className="text-xs text-muted-foreground">{requirements.length}</span>
      </div>
      <div className="space-y-3">
        {requirements.map((requirement) => (
          <RequirementCard key={requirement.id} requirement={requirement} />
        ))}
      </div>
    </section>
  );
}

export function RequirementExplorer({ project }: { project: Project }) {
  const statuses: RequirementStatus[] = ["confirmed", "unclear", "missing"];
  return (
    <div className="space-y-7">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {statuses.map((status) => (
          <div key={status} className="rounded-xl border border-border bg-card p-3 sm:p-4">
            <p className="text-2xl font-semibold text-foreground">
              {countRequirements(project, status)}
            </p>
            <p className="mt-1 text-xs capitalize text-muted-foreground">{status}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-6 text-foreground">
        <p className="font-semibold">Demo analysis, not live AI</p>
        <p className="mt-1 text-muted-foreground">
          A small rule-based mock organises explicit statements. Ambiguous statements stay Unclear,
          and Missing items never become Confirmed without evidence.
        </p>
      </div>
      {project.requirements.length === 0 ? (
        <EmptyState
          icon={<FileQuestion className="h-5 w-5" aria-hidden="true" />}
          title="No candidate requirements yet"
          description="Submit a client request to run the local demo analysis. Nothing will be marked confirmed without an explicit supporting statement."
        />
      ) : (
        statuses.map((status) => (
          <RequirementGroup
            key={status}
            status={status}
            requirements={project.requirements.filter(
              (requirement) => requirement.status === status,
            )}
          />
        ))
      )}
    </div>
  );
}
