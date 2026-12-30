import { useState } from "react";
import { MessageCircleQuestion, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspace } from "@/lib/setu/workspace";
import type { Project, Role } from "@/lib/setu/types";
import { EmptyState } from "./empty-state";
import { EvidenceBadge } from "./evidence";

function AnswerForm({ project, questionId }: { project: Project; questionId: string }) {
  const { answerQuestion } = useWorkspace();
  const [answer, setAnswer] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function submitAnswer() {
    if (!answer.trim()) return;
    setIsSaving(true);
    answerQuestion(project.id, questionId, answer);
    setAnswer("");
    setIsSaving(false);
    toast.success("Answer added as client clarification evidence");
  }

  return (
    <div className="mt-4 rounded-lg border border-accent bg-accent/20 p-3">
      <label htmlFor={`answer-${questionId}`} className="text-sm font-medium text-foreground">
        Your answer
      </label>
      <Textarea
        id={`answer-${questionId}`}
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        placeholder="Answer in your own words. This will stay separate from the original request."
        className="mt-2 min-h-24 bg-card"
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Your answer becomes a new evidence source.</p>
        <Button size="sm" onClick={submitAnswer} disabled={!answer.trim() || isSaving}>
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {isSaving ? "Saving…" : "Send answer"}
        </Button>
      </div>
    </div>
  );
}

function QuestionComposer({ project }: { project: Project }) {
  const { addQuestion } = useWorkspace();
  const [question, setQuestion] = useState("");
  const [requirementId, setRequirementId] = useState("none");

  function submitQuestion() {
    if (!question.trim()) return;
    addQuestion(project.id, question, requirementId === "none" ? undefined : requirementId);
    setQuestion("");
    setRequirementId("none");
    toast.success("Clarification question added");
  }

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">Ask a clarification</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Ask about a specific requirement or capture a new question for the client.
          </p>
        </div>
      </div>
      <div className="mt-5 grid gap-4">
        <div>
          <label htmlFor="question-requirement" className="text-sm font-medium text-foreground">
            Related requirement{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <Select value={requirementId} onValueChange={setRequirementId}>
            <SelectTrigger
              id="question-requirement"
              className="mt-2 bg-background"
              aria-label="Related requirement"
            >
              <SelectValue placeholder="Choose a requirement" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No specific requirement</SelectItem>
              {project.requirements.map((requirement) => (
                <SelectItem key={requirement.id} value={requirement.id}>
                  {requirement.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="new-question" className="text-sm font-medium text-foreground">
            Question
          </label>
          <Textarea
            id="new-question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="What needs to be decided before work begins?"
            className="mt-2 min-h-24 bg-background"
          />
        </div>
        <div className="flex justify-end">
          <Button onClick={submitQuestion} disabled={!question.trim()}>
            <Send className="h-4 w-4" aria-hidden="true" />
            Add question
          </Button>
        </div>
      </div>
    </section>
  );
}

export function QuestionsPanel({ project, role }: { project: Project; role: Role }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
          Shared clarification log
        </p>
        <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
          Questions make the blueprint honest.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Answers are added as client clarification evidence. They do not rewrite the original
          request or silently change a requirement status.
        </p>
      </div>
      {role === "developer" && <QuestionComposer project={project} />}
      <section className="space-y-4" aria-label="Clarification questions">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-foreground">{project.questions.length} questions</h2>
          <span className="text-xs text-muted-foreground">
            {project.questions.filter((question) => !question.answer).length} awaiting an answer
          </span>
        </div>
        {project.questions.length === 0 ? (
          <EmptyState
            icon={<MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />}
            title="No questions yet"
            description={
              role === "developer"
                ? "Use the composer above to ask the first clarification question."
                : "Your developer has not asked a clarification question yet."
            }
          />
        ) : (
          project.questions.map((question) => {
            const requirement = project.requirements.find(
              (item) => item.id === question.requirementId,
            );
            return (
              <article
                key={question.id}
                className="rounded-xl border border-border bg-card p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{question.askedBy}</span>
                  <span>·</span>
                  <span>{question.createdAt}</span>
                  {requirement && (
                    <>
                      <span>·</span>
                      <span className="text-primary">{requirement.title}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-3 text-base font-semibold leading-7 text-foreground">
                  {question.question}
                </h3>
                {question.answer ? (
                  <div className="mt-4 rounded-lg border border-accent bg-accent/20 p-4">
                    <EvidenceBadge kind="client_clarification" />
                    <blockquote className="mt-3 text-sm leading-6 text-foreground">
                      “{question.answer}”
                    </blockquote>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {question.answeredBy} · {question.answeredAt}
                    </p>
                  </div>
                ) : role === "client" ? (
                  <AnswerForm project={project} questionId={question.id} />
                ) : (
                  <p className="mt-4 rounded-lg bg-secondary/70 px-3 py-2.5 text-sm text-muted-foreground">
                    Waiting for the client to answer.
                  </p>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
