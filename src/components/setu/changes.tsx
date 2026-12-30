import { useState } from "react";
import { GitPullRequest, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspace } from "@/lib/setu/workspace";
import { isBlueprintApproved } from "@/lib/setu/project-utils";
import type { Project, Role } from "@/lib/setu/types";
import { EmptyState } from "./empty-state";

export function ChangesPanel({ project, role }: { project: Project; role: Role }) {
  const { addChangeRequest, reviewChangeRequest } = useWorkspace();
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [impactDrafts, setImpactDrafts] = useState<Record<string, string>>({});
  const approved = isBlueprintApproved(project);

  function submit() {
    if (!title.trim() || !detail.trim() || !approved) return;
    addChangeRequest(project.id, title, detail, role);
    setTitle("");
    setDetail("");
    toast.success("Change request added to the shared project");
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
          Scope changes
        </p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
          Keep new ideas out of the original agreement.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Each request is reviewed separately. Accepted changes reopen blueprint approval so both
          sides sign off on the updated scope.
        </p>
      </div>
      {approved ? (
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
                placeholder="Describe the reason and desired outcome."
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={submit} disabled={!title.trim() || !detail.trim()}>
                Add change request
              </Button>
            </div>
          </div>
        </section>
      ) : (
        <p className="rounded-xl border border-border bg-secondary/50 p-4 text-sm text-muted-foreground">
          New requests are paused until both sides approve the current blueprint. Your existing
          change history remains available below.
        </p>
      )}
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
              {change.impact && (
                <p className="mt-3 rounded-lg bg-secondary/60 p-3 text-sm leading-6">
                  <strong>Impact review:</strong> {change.impact}
                </p>
              )}
              {change.status === "open" && role === "developer" && (
                <div className="mt-4 space-y-2">
                  <label htmlFor={`impact-${change.id}`} className="text-sm font-medium">
                    Impact review (effort, cost or timeline)
                  </label>
                  <Textarea
                    id={`impact-${change.id}`}
                    value={impactDrafts[change.id] ?? ""}
                    onChange={(event) =>
                      setImpactDrafts((drafts) => ({ ...drafts, [change.id]: event.target.value }))
                    }
                    placeholder="Explain the likely impact before the client decides."
                  />
                  <Button
                    size="sm"
                    disabled={!impactDrafts[change.id]?.trim()}
                    onClick={() => {
                      reviewChangeRequest(project.id, change.id, "open", impactDrafts[change.id]);
                      toast.success("Impact review saved for the client.");
                    }}
                  >
                    Save impact review
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      reviewChangeRequest(
                        project.id,
                        change.id,
                        "declined",
                        impactDrafts[change.id] || "Not accepted by the developer.",
                      );
                      toast.info("Change request declined.");
                    }}
                  >
                    Decline request
                  </Button>
                </div>
              )}
              {change.status === "open" && role === "client" && change.impact && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      reviewChangeRequest(project.id, change.id, "accepted", change.impact ?? "");
                      toast.success(
                        "Change accepted. Both sides must approve the updated blueprint.",
                      );
                    }}
                  >
                    Accept change
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      reviewChangeRequest(project.id, change.id, "declined", change.impact ?? "");
                      toast.info("Change declined.");
                    }}
                  >
                    Decline
                  </Button>
                </div>
              )}
            </article>
          ))
        )}
      </section>
    </div>
  );
}
