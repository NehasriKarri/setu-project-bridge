import { useState } from "react";
import { LockKeyhole, NotebookPen, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspace } from "@/lib/setu/workspace";
import type { Project } from "@/lib/setu/types";
import { EmptyState } from "./empty-state";

export function PrivateNotesPanel({ project }: { project: Project }) {
  const { addPrivateNote } = useWorkspace();
  const [content, setContent] = useState("");

  function submit() {
    if (!content.trim()) return;
    addPrivateNote(project.id, content);
    setContent("");
    toast.success("Private developer note added");
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-primary/25 bg-primary/5 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
              Developer-only space
            </p>
            <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
              Private notes, kept out of the client view.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              These notes are rendered only in the Developer Portal. This is a demo separation, not
              secure role-based access control.
            </p>
          </div>
        </div>
      </div>
      <section className="rounded-xl border border-primary/25 bg-card p-4 sm:p-5">
        <label
          htmlFor="private-note"
          className="flex items-center gap-2 text-sm font-semibold text-foreground"
        >
          <NotebookPen className="h-4 w-4 text-primary" aria-hidden="true" /> New private note
        </label>
        <Textarea
          id="private-note"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="mt-3 min-h-28 bg-background"
          placeholder="Capture implementation considerations, risks or follow-ups for yourself."
        />
        <div className="mt-3 flex justify-end">
          <Button onClick={submit} disabled={!content.trim()}>
            <Plus className="h-4 w-4" aria-hidden="true" /> Add private note
          </Button>
        </div>
      </section>
      <section className="space-y-3" aria-label="Private notes list">
        <h2 className="font-semibold text-foreground">
          {project.privateNotes.length} private notes
        </h2>
        {project.privateNotes.length === 0 ? (
          <EmptyState
            icon={<NotebookPen className="h-5 w-5" aria-hidden="true" />}
            title="No private notes yet"
            description="Use this space for developer-only context that should not appear in the shared client workspace."
          />
        ) : (
          project.privateNotes.map((note) => (
            <article
              key={note.id}
              className="rounded-xl border border-primary/20 bg-card p-4 sm:p-5"
            >
              <p className="whitespace-pre-wrap text-sm leading-7 text-foreground/90">
                {note.content}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                {note.author} · {note.createdAt}
              </p>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
