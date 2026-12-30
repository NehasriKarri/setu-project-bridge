import { useState } from "react";
import { GitPullRequest, LockKeyhole, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspace } from "@/lib/setu/workspace";
import { isBlueprintApproved } from "@/lib/setu/project-utils";
import type { Project, Role } from "@/lib/setu/types";
import { EmptyState } from "./empty-state";

export function ChangesPanel({ project, role }: { project: Project; role: Role }) {
  const { addChangeRequest } = useWorkspace();
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const approved = isBlueprintApproved(project);

  function submit() {
    if (!title.trim() || !detail.trim()) return;
    addChangeRequest(project.id, title, detail, role);
    setTitle("");
    setDetail("");
    toast.success("Change request added to the shared project");
  }

  if (!approved) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
            Scope changes
          </p>
          <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
            Discuss changes to the approved blueprint.
          </h1>
        </div>
        <EmptyState
          icon={<LockKeyhole className="h-5 w-5" aria-hidden="true" />}
          title="Change requests unlock after approval"
          description="Approve the blueprint on both sides first. Then new requests can be discussed without rewriting the original agreement."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
          Scope changes
        </p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
          Discuss changes to the approved blueprint.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          A change request is a new conversation, not an invisible edit to the approved blueprint.
        </p>
      </div>
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="flex items-center gap-2 font-semibold text-foreground">
          <Plus className="h-4 w-4 text-primary" aria-hidden="true" /> Add a change request
        </h2>
        <div className="mt-4 grid gap-4">
          <div>
            <label htmlFor="change-title" className="text-sm font-medium text-foreground">
              Short title
            </label>
            <Input
              id="change-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-2 bg-background"
              placeholder="What would you like to change?"
            />
          </div>
          <div>
            <label htmlFor="change-detail" className="text-sm font-medium text-foreground">
              Context
            </label>
            <Textarea
              id="change-detail"
              value={detail}
              onChange={(event) => setDetail(event.target.value)}
              className="mt-2 min-h-24 bg-background"
              placeholder="Describe the reason and the desired outcome."
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={submit} disabled={!title.trim() || !detail.trim()}>
              Add change request
            </Button>
          </div>
        </div>
      </section>
      <section className="space-y-3" aria-label="Change requests">
        <h2 className="font-semibold text-foreground">
          {project.changeRequests.length} change requests
        </h2>
        {project.changeRequests.length === 0 ? (
          <EmptyState
            icon={<GitPullRequest className="h-5 w-5" aria-hidden="true" />}
            title="No change requests"
            description="When the approved scope needs to change, capture it here so both roles can see the request."
          />
        ) : (
          project.changeRequests.map((change) => (
            <article key={change.id} className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-foreground">{change.title}</h3>
                <span className="rounded-full bg-warning/10 px-2.5 py-1 text-xs font-medium capitalize text-warning">
                  {change.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{change.detail}</p>
              <p className="mt-3 text-xs capitalize text-muted-foreground">
                Requested by {change.requestedBy} · {change.createdAt}
              </p>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
