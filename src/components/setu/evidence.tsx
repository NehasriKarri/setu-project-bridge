import {
  CircleHelp,
  FilePenLine,
  Lightbulb,
  MessageSquareText,
  Quote,
  UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { EvidenceKind, EvidenceSource, RequirementStatus } from "@/lib/setu/types";
import { cn } from "@/lib/utils";

const evidenceLabels: Record<EvidenceKind, string> = {
  original_request: "Original client request",
  client_clarification: "Client clarification",
  developer_suggestion: "Developer suggestion",
  user_edit: "User-edited content",
};

const evidenceIcons: Record<EvidenceKind, typeof Quote> = {
  original_request: Quote,
  client_clarification: MessageSquareText,
  developer_suggestion: Lightbulb,
  user_edit: FilePenLine,
};

export function EvidenceBadge({ kind }: { kind: EvidenceKind }) {
  const Icon = evidenceIcons[kind] ?? UserRound;
  return (
    <Badge
      variant="outline"
      className={cn(
        "w-fit gap-1.5 border-transparent px-2 py-1 text-[0.68rem] font-medium",
        kind === "original_request" && "bg-secondary text-secondary-foreground",
        kind === "client_clarification" && "bg-accent text-accent-foreground",
        kind === "developer_suggestion" && "bg-primary/10 text-primary",
        kind === "user_edit" && "bg-warning/10 text-warning",
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {evidenceLabels[kind]}
    </Badge>
  );
}

export function NoEvidenceBadge() {
  return (
    <Badge
      variant="outline"
      className="w-fit gap-1.5 border-border bg-muted px-2 py-1 text-[0.68rem] font-medium text-muted-foreground"
    >
      <CircleHelp className="h-3 w-3" aria-hidden="true" />
      No supporting evidence
    </Badge>
  );
}

export function RequirementStatusBadge({ status }: { status: RequirementStatus }) {
  const labels: Record<RequirementStatus, string> = {
    confirmed: "Confirmed",
    unclear: "Unclear",
    missing: "Missing",
  };
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-transparent px-2.5 py-1 text-[0.68rem] font-semibold",
        status === "confirmed" && "bg-success/10 text-success",
        status === "unclear" && "bg-warning/10 text-warning",
        status === "missing" && "bg-muted text-muted-foreground",
      )}
    >
      {status === "unclear" && <CircleHelp className="mr-1 h-3 w-3" aria-hidden="true" />}
      {labels[status]}
    </Badge>
  );
}

export function EvidenceQuote({ evidence }: { evidence: EvidenceSource }) {
  return (
    <div className="rounded-lg border border-border/70 bg-background/70 p-3">
      <EvidenceBadge kind={evidence.kind} />
      <blockquote className="mt-2.5 border-l-2 border-primary/40 pl-3 text-sm leading-6 text-foreground/85">
        “{evidence.quote}”
      </blockquote>
      <p className="mt-2 text-xs text-muted-foreground">
        {evidence.author} · {evidence.createdAt}
      </p>
    </div>
  );
}
