import { useState } from "react";
import { CircleHelp, FileQuestion, ShieldCheck, ChevronDown, ChevronUp } from "lucide-react";
import { EvidenceQuote, NoEvidenceBadge, RequirementStatusBadge } from "./evidence";
import { EmptyState } from "./empty-state";
import type { Project, Requirement, RequirementStatus } from "@/lib/setu/types";
import { countRequirements } from "@/lib/setu/project-utils";

function RequirementCard({
  requirement,
  originalRequest,
}: {
  requirement: Requirement;
  originalRequest: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const originalEvidence = requirement.evidence.filter((item) => item.kind === "original_request");
  const clarificationEvidence = requirement.evidence.filter(
    (item) => item.kind === "client_clarification",
  );
  const missing = requirement.status === "missing";

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_12px_rgba(55,38,44,0.035)]">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-start justify-between gap-4 p-4 text-left outline-none transition-colors hover:bg-secondary/35 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:p-5"
      >
        <span className="min-w-0">
          <span className="block font-semibold leading-6 text-foreground">{requirement.title}</span>
          <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">
            {requirement.detail}
          </span>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            {expanded
              ? "Hide evidence"
              : missing
                ? "See what needs deciding"
                : "See source evidence"}
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-2">
          <RequirementStatusBadge status={requirement.status} />
        </span>
      </button>
      {expanded && (
        <div className="border-t border-border bg-[#F5EFE6] px-4 py-4 sm:px-5">
          {missing ? (
            <div className="space-y-3">
              <NoEvidenceBadge />
              <p className="text-sm font-medium text-foreground">Not mentioned in the request</p>
              <p className="text-sm leading-6 text-muted-foreground">
                This detail is not present in the client's original message. It should be discussed
                before it is added to the agreed scope.
              </p>
              <div className="rounded-xl border border-[#D8C7B8] bg-card p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Suggested question
                </p>
                <p className="mt-1.5 text-sm leading-6 text-foreground">
                  What should the project team decide about: {requirement.title.toLowerCase()}?
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {originalEvidence.map((evidence) => {
                const exactPhraseExists = originalRequest.includes(evidence.quote);
                return (
                  <div
                    key={evidence.id}
                    className="rounded-xl border border-[#D8C7B8] bg-card p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Highlighted source · original request
                      </span>
                      <span className="text-xs text-muted-foreground">{evidence.author}</span>
                    </div>
                    {exactPhraseExists ? (
                      <blockquote className="mt-2 border-l-[3px] border-[#A4533D] bg-[#F7E9DF] px-3 py-2.5 text-sm leading-6 text-foreground">
                        “{evidence.quote}”
                      </blockquote>
                    ) : (
                      <p className="mt-2 text-sm text-destructive">
                        The stored source phrase could not be matched to the current original
                        request. It has not been replaced with another quote.
                      </p>
                    )}
                  </div>
                );
              })}
              {clarificationEvidence.map((evidence) => (
                <div
                  key={evidence.id}
                  className="rounded-xl border border-[#C8D2C1] bg-[#F0F3EC] p-3.5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#40533E]">
                    Separate client clarification
                  </p>
                  <blockquote className="mt-2 text-sm leading-6 text-foreground">
                    “{evidence.quote}”
                  </blockquote>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {evidence.author} · {evidence.createdAt}
                  </p>
                </div>
              ))}
              {requirement.evidence
                .filter(
                  (item) =>
                    item.kind !== "original_request" && item.kind !== "client_clarification",
                )
                .map((evidence) => (
                  <EvidenceQuote key={evidence.id} evidence={evidence} />
                ))}
              {originalEvidence.length === 0 && clarificationEvidence.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No client source has been attached to this item yet.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function RequirementGroup({
  status,
  requirements,
  originalRequest,
}: {
  status: RequirementStatus;
  requirements: Requirement[];
  originalRequest: string;
}) {
  if (requirements.length === 0) return null;
  const labels: Record<RequirementStatus, string> = {
    confirmed: "Confirmed by the available evidence",
    unclear: "Needs a client decision",
    missing: "Not stated yet",
  };
  return (
    <section className="overflow-hidden rounded-2xl border border-[#D8C7B8] bg-[#FFFDF8] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#E6DDD3] pb-3">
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
          <RequirementCard
            key={requirement.id}
            requirement={requirement}
            originalRequest={originalRequest}
          />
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
        {statuses.map((status) => {
          const palette =
            status === "confirmed"
              ? { bg: "#E8EDE4", ink: "#304633", mark: "✓", caption: "Has evidence" }
              : status === "unclear"
                ? { bg: "#F2E7CC", ink: "#624315", mark: "?", caption: "Needs a decision" }
                : { bg: "#F2DED5", ink: "#713C2E", mark: "—", caption: "Not mentioned" };
          return (
            <div
              key={status}
              className="relative overflow-hidden rounded-2xl border border-[#D8C7B8] p-3.5 sm:p-4"
              style={{ backgroundColor: palette.bg, color: palette.ink }}
            >
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-5 font-display text-7xl opacity-[0.10]"
              >
                {palette.mark}
              </span>
              <p className="relative text-3xl font-semibold tabular-nums">
                {countRequirements(project, status)}
              </p>
              <p className="relative mt-1 text-sm font-semibold capitalize">{status}</p>
              <p className="relative mt-1 hidden text-[11px] sm:block">{palette.caption}</p>
            </div>
          );
        })}
      </div>
      <div className="rounded-2xl border border-[#D8C7B8] bg-[#F5EFE6] p-4 text-sm leading-6 text-foreground">
        <p className="font-semibold">Follow the evidence, not the assumption.</p>
        <p className="mt-1 text-muted-foreground">
          Open any item to see the original wording behind it. Missing items have no quote; client
          answers are kept as separate clarification evidence.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Demo analysis uses local rules, not a live AI service.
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
            originalRequest={project.originalRequest}
          />
        ))
      )}
    </div>
  );
}
