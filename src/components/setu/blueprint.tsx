import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  FilePlus2,
  Pencil,
  ShieldCheck,
  X,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspace } from "@/lib/setu/workspace";
import { isBlueprintApproved } from "@/lib/setu/project-utils";
import type { BlueprintSection, Project, Role } from "@/lib/setu/types";
import { EmptyState } from "./empty-state";
import { EvidenceBadge } from "./evidence";

function ApprovalStatus({ project, role }: { project: Project; role: Role }) {
  const { setApproval } = useWorkspace();
  const approved = isBlueprintApproved(project);
  const ownDecision = project.approvals[role];

  function decide(decision: "approved" | "rejected") {
    setApproval(project.id, role, decision);
    if (decision === "approved") {
      toast.success("Your blueprint approval is recorded in this demo");
    } else {
      toast.info("Blueprint returned to review; both sides can see the decision");
    }
  }

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            {approved ? (
              <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            )}
            <h2 className="font-semibold text-foreground">
              {approved ? "Blueprint approved by both sides" : "Explicit approval required"}
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            {approved
              ? "The shared blueprint is approved. Milestones and change requests are now available."
              : "Approval is per role. A developer suggestion or an edited section never counts as client approval."}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => decide("approved")}
            disabled={ownDecision === "approved"}
            className="bg-success text-success-foreground hover:bg-success/90"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            {ownDecision === "approved" ? "You approved" : "Approve blueprint"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => decide("rejected")}
            disabled={ownDecision === "rejected"}
          >
            <XCircle className="h-4 w-4" aria-hidden="true" />
            {ownDecision === "rejected" ? "Changes requested" : "Request changes"}
          </Button>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Requesting changes rejects the current blueprint and returns it to review.
      </p>
      <div className="mt-5 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
        {(["client", "developer"] as Role[]).map((itemRole) => {
          const decision = project.approvals[itemRole];
          return (
            <div
              key={itemRole}
              className="flex items-center justify-between rounded-lg bg-background/70 px-3 py-2.5 text-sm"
            >
              <span className="capitalize text-muted-foreground">{itemRole} approval</span>
              <span
                className={
                  decision === "approved"
                    ? "font-medium text-success"
                    : decision === "rejected"
                      ? "font-medium text-warning"
                      : "text-muted-foreground"
                }
              >
                {decision === "approved"
                  ? "Approved"
                  : decision === "rejected"
                    ? "Changes requested"
                    : "Pending"}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function BlueprintSectionCard({
  section,
  project,
  role,
}: {
  section: BlueprintSection;
  project: Project;
  role: Role;
}) {
  const { updateBlueprintSection } = useWorkspace();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(section.content);

  function save() {
    if (!draft.trim()) return;
    updateBlueprintSection(project.id, section.id, draft, role);
    setIsEditing(false);
    toast.success("Blueprint section marked as user-edited content");
  }

  return (
    <article className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-foreground">{section.title}</h3>
            <EvidenceBadge kind={section.provenance} />
          </div>
          {section.lastEditedBy && (
            <p className="mt-1 text-xs text-warning">
              Edited by the {section.lastEditedBy} in this demo
            </p>
          )}
        </div>
        {!isEditing && (
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)} className="shrink-0">
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            Edit section
          </Button>
        )}
      </div>
      {isEditing ? (
        <div className="mt-4">
          <label htmlFor={`section-${section.id}`} className="sr-only">
            Edit {section.title}
          </label>
          <Textarea
            id={`section-${section.id}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="min-h-32 bg-background"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            Saving marks this section as user-edited. It will not be presented as an original client
            quote.
          </p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={save} disabled={!draft.trim()}>
              <Check className="h-4 w-4" aria-hidden="true" /> Save section
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setDraft(section.content);
                setIsEditing(false);
              }}
            >
              <X className="h-4 w-4" aria-hidden="true" /> Cancel
            </Button>
          </div>
        </div>
      ) : (
        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground/90">
          {section.content}
        </p>
      )}
      <div className="mt-4 border-t border-border/70 pt-3">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Source note
        </p>
        <p className="mt-1.5 text-xs italic leading-5 text-muted-foreground">
          “{section.sourceQuote}”
        </p>
      </div>
    </article>
  );
}

function AddSection({ project, role }: { project: Project; role: Role }) {
  const { addBlueprintSection } = useWorkspace();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function add() {
    if (!title.trim() || !content.trim()) return;
    addBlueprintSection(project.id, title, content, role);
    setTitle("");
    setContent("");
    setIsOpen(false);
    toast.success("New user-edited blueprint section added");
  }

  if (!isOpen) {
    return (
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        <FilePlus2 className="h-4 w-4" aria-hidden="true" /> Add blueprint section
      </Button>
    );
  }

  return (
    <section className="rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
      <h3 className="font-semibold text-foreground">Add a working section</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        This will be labelled as user-edited content, not client evidence.
      </p>
      <div className="mt-4 grid gap-3">
        <div>
          <label htmlFor="new-section-title" className="text-sm font-medium text-foreground">
            Section title
          </label>
          <Input
            id="new-section-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="mt-2 bg-card"
            placeholder="e.g. Launch checklist"
          />
        </div>
        <div>
          <label htmlFor="new-section-content" className="text-sm font-medium text-foreground">
            Content
          </label>
          <Textarea
            id="new-section-content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="mt-2 min-h-24 bg-card"
            placeholder="Write the agreed or proposed detail here."
          />
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={add} disabled={!title.trim() || !content.trim()}>
            Add section
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
        </div>
      </div>
    </section>
  );
}

export function BlueprintPanel({ project, role }: { project: Project; role: Role }) {
  async function copyBlueprint() {
    const lines = [
      `PROJECT BLUEPRINT — ${project.name}`,
      "",
      ...project.blueprint.flatMap((section) => [`${section.title}\n${section.content}`, ""]),
      "REQUIREMENTS",
      ...project.requirements.map(
        (item) => `[${item.status.toUpperCase()}] ${item.title}: ${item.detail}`,
      ),
      "",
      "OPEN CLARIFICATIONS",
      ...project.questions.filter((item) => !item.answer).map((item) => `- ${item.question}`),
      "",
      "EXCLUDED / NOT CONFIRMED",
      ...project.requirements
        .filter((item) => item.status !== "confirmed")
        .map((item) => `- ${item.title}: ${item.status}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      toast.success("Blueprint copied to clipboard");
    } catch {
      toast.error("Clipboard access is unavailable in this browser");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
          Shared project blueprint
        </p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
          Review and approve the project blueprint.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Both roles can review and edit the working blueprint. Every section keeps its provenance
          visible.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">A shared working document, not a contract.</p>
        <Button variant="outline" size="sm" onClick={copyBlueprint}>
          <Copy className="h-4 w-4" aria-hidden="true" /> Copy project plan
        </Button>
      </div>
      <ApprovalStatus project={project} role={role} />
      {project.blueprint.length === 0 ? (
        <EmptyState
          icon={<FilePlus2 className="h-5 w-5" aria-hidden="true" />}
          title="No blueprint sections yet"
          description="Start with a small working section. New sections are marked as user-edited so they are not mistaken for client evidence."
        />
      ) : (
        <div className="space-y-4">
          {project.blueprint.map((section) => (
            <BlueprintSectionCard
              key={section.id}
              section={section}
              project={project}
              role={role}
            />
          ))}
        </div>
      )}
      <AddSection project={project} role={role} />
    </div>
  );
}
