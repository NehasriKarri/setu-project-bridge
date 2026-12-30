export type Role = "client" | "developer";

export type EvidenceKind =
  "original_request" | "client_clarification" | "developer_suggestion" | "user_edit";

export interface EvidenceSource {
  id: string;
  kind: EvidenceKind;
  quote: string;
  author: string;
  createdAt: string;
}

export type RequirementStatus = "confirmed" | "unclear" | "missing";

export interface Requirement {
  id: string;
  title: string;
  detail: string;
  status: RequirementStatus;
  evidence: EvidenceSource[];
}

export interface ClarificationQuestion {
  id: string;
  question: string;
  requirementId?: string;
  askedBy: string;
  createdAt: string;
  answer?: string;
  answeredBy?: string;
  answeredAt?: string;
}

export interface BlueprintSection {
  id: string;
  title: string;
  content: string;
  provenance: EvidenceKind;
  sourceQuote: string;
  lastEditedBy?: Role;
}

export type ApprovalDecision = "pending" | "approved" | "rejected";

export type MilestoneStatus = "not_started" | "in_progress" | "done";

export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: MilestoneStatus;
  dueLabel: string;
}

export interface ChangeRequest {
  id: string;
  title: string;
  detail: string;
  requestedBy: Role;
  status: "open" | "accepted" | "declined";
  createdAt: string;
  impact?: string;

}

export interface PrivateNote {
  id: string;
  content: string;
  author: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  clientOrganisation: string;
  developerName: string;
  createdAt: string;
  originalRequest: string;
  requestText: string;
  requestEdited: boolean;
  requirements: Requirement[];
  questions: ClarificationQuestion[];
  blueprint: BlueprintSection[];
  approvals: Record<Role, ApprovalDecision>;
  milestones: Milestone[];
  changeRequests: ChangeRequest[];
  privateNotes: PrivateNote[];
}

export interface NewProjectInput {
  name: string;
  requestText: string;
}
