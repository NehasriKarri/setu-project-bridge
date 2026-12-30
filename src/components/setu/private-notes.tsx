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
      <div className="rounded-2xl border border-[#D8C7B8] bg-[#382B36] p-5 text-[#F7F2E9] sm:p-6">
        <div className="flex items-start gap-3">
          <NotebookPen className="mt-0.5 h-5 w-5 shrink-0 text-[#E6B69F]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E6B69F]">
              Developer workspace
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl">
              A place to think things through.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#F0E5DD]">
              Keep implementation thoughts, risks and follow-ups separate from the shared project
              record.
            </p>
          </div>
        </div>
      </div>
      <section className="relative overflow-hidden rounded-2xl border border-[#D8C7B8] bg-[#FFFDF8] p-4 shadow-sm sm:p-6">
        <div
          className="pointer-events-none absolute bottom-0 left-9 top-0 border-l border-[#DCA99A]/60"
          aria-hidden="true"
        />
        <div className="relative pl-7">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="private-note"
              className="flex items-center gap-2 text-sm font-semibold text-[#382B36]"
            >
              <NotebookPen className="h-4 w-4 text-[#A4533D]" aria-hidden="true" /> New notebook
              entry
            </label>
            <span className="text-xs text-[#625A5D]">Developer notes</span>
          </div>
          <Textarea
            id="private-note"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="mt-4 min-h-32 resize-y border-[#DED3C7] bg-[#FFFDF8] text-[#29272A] placeholder:text-[#756B6B] focus-visible:ring-[#A4533D]"
            placeholder="A thought to revisit, an implementation risk, or a follow-up..."
          />
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5 text-xs text-[#625A5D]">
              <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
              UI-only separation in this demo; no authentication or server-side access controls.
            </p>
            <Button
              onClick={submit}
              disabled={!content.trim()}
              className="bg-[#A4533D] text-white hover:bg-[#88432F]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" /> Add note
            </Button>
          </div>
        </div>
      </section>
      <section className="space-y-3" aria-label="Private notes list">
        <h2 className="font-semibold text-foreground">
          {project.privateNotes.length} notebook entries
        </h2>
        {project.privateNotes.length === 0 ? (
          <EmptyState
            icon={<NotebookPen className="h-5 w-5" aria-hidden="true" />}
            title="Your notebook is empty"
            description="Add a note when you want to keep an implementation thought separate from the shared project."
          />
        ) : (
          project.privateNotes.map((note) => (
            <article
              key={note.id}
              className="rounded-2xl border border-[#D8C7B8] bg-[#FFFDF8] p-4 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <NotebookPen className="mt-1 h-4 w-4 shrink-0 text-[#A4533D]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="whitespace-pre-wrap text-sm leading-7 text-[#29272A]">
                    {note.content}
                  </p>
                  <p className="mt-3 text-xs text-[#625A5D]">
                    {note.author} · {note.createdAt}
                  </p>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
