import { useState } from "react";
import { FilePenLine, FilePlus2, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspace } from "@/lib/setu/workspace";
import type { Project } from "@/lib/setu/types";
import { EvidenceBadge } from "./evidence";

function NewProjectForm({ onCreated }: { onCreated: () => void }) {
  const { createProject } = useWorkspace();
  const [name, setName] = useState("");
  const [requestText, setRequestText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit() {
    if (!name.trim() || !requestText.trim()) return;
    setIsSubmitting(true);
    try {
      await createProject({ name, requestText });
      setName("");
      setRequestText("");
      toast.success("Demo project created with conservative mock analysis");
      onCreated();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <FilePlus2 className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">Start a new project</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Submit a free-text request. The demo will organise explicit statements without inventing
            missing detail.
          </p>
        </div>
      </div>
      <div className="mt-5 grid gap-4">
        <div>
          <label htmlFor="new-project-name" className="text-sm font-medium text-foreground">
            Project name
          </label>
          <Input
            id="new-project-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Cedar Studio enquiry"
            className="mt-2 bg-background"
          />
        </div>
        <div>
          <label htmlFor="new-project-request" className="text-sm font-medium text-foreground">
            What do you need?
          </label>
          <Textarea
            id="new-project-request"
            value={requestText}
            onChange={(event) => setRequestText(event.target.value)}
            placeholder="Describe the request in your own words. Include what is decided and what is still open."
            className="mt-2 min-h-36 bg-background"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Rule-based demo analysis · no AI
            provider
          </p>
          <Button onClick={submit} disabled={!name.trim() || !requestText.trim() || isSubmitting}>
            <Send className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? "Organising request…" : "Submit request"}
          </Button>
        </div>
      </div>
    </section>
  );
}

function SubmittedRequest({ project }: { project: Project }) {
  const { updateRequest } = useWorkspace();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(project.requestText);

  const [isSaving, setIsSaving] = useState(false);

  async function save() {
    if (!draft.trim() || isSaving) return;
    setIsSaving(true);
    try {
      await updateRequest(project.id, draft);
      setIsEditing(false);
      toast.success("Request updated and requirements reanalysed");
    } catch {
      toast.error("Could not reanalyse request. Previous project data is unchanged.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold text-foreground">Submitted request</h2>
            {project.requestEdited && <EvidenceBadge kind="user_edit" />}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Submitted {project.createdAt} · {project.clientName}
          </p>
        </div>
        {!isEditing && (
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
            <FilePenLine className="h-3.5 w-3.5" aria-hidden="true" /> Edit request
          </Button>
        )}
      </div>
      {isEditing ? (
        <div className="mt-4">
          <label htmlFor="edit-project-request" className="sr-only">
            Edit submitted request
          </label>
          <Textarea
            id="edit-project-request"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="min-h-52 bg-background"
          />
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Saving reruns local analysis. Existing client answers are preserved separately wherever
            their requirement still matches.
          </p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={save} disabled={!draft.trim()}>
              {isSaving ? "Reanalysing…" : "Save and reanalyse"}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setDraft(project.requestText);
                setIsEditing(false);
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground/90">
          {project.requestText}
        </p>
      )}
      {project.requestEdited && !isEditing && (
        <details className="mt-4 rounded-lg bg-secondary/60 p-3 text-sm">
          <summary className="cursor-pointer font-medium text-foreground">
            View original submission
          </summary>
          <p className="mt-3 whitespace-pre-wrap leading-6 text-muted-foreground">
            {project.originalRequest}
          </p>
        </details>
      )}
    </section>
  );
}

export function RequestPanel({ project, onCreated }: { project: Project; onCreated: () => void }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
          Client intake
        </p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
          Submit and review a client request.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          The original request stays available as evidence. Later edits and answers are shown
          separately.
        </p>
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SubmittedRequest project={project} />
        <NewProjectForm onCreated={onCreated} />
      </div>
    </div>
  );
}
