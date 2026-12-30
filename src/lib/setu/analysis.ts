import type { EvidenceSource, Requirement } from "./types";

export interface RequirementAnalysisService {
  analyze(requestText: string): Promise<Requirement[]>;
}

const ambiguousWords =
  /\b(maybe|perhaps|possibly|unsure|not sure|haven't decided|have not decided|could|might)\b/i;
const explicitWords = /\b(needs?|want|would like|should|must|please|require|required)\b/i;

function titleFor(statement: string, index: number): string {
  const lower = statement.toLowerCase();
  if (lower.includes("email")) return "Email notification";
  if (lower.includes("inventory")) return "Inventory visibility";
  if (lower.includes("account")) return "Account administration";
  if (lower.includes("delivery")) return "Delivery details";
  if (lower.includes("launch")) return "Target launch";
  if (lower.includes("catalogue") || lower.includes("catalog")) return "Catalogue access";
  return `Client statement ${index + 1}`;
}

function splitStatements(requestText: string): string[] {
  return requestText
    .split(/(?<=[.!?])\s+|\n+/)
    .map((statement) => statement.trim())
    .filter(Boolean);
}

/**
 * Deliberately small, deterministic demo analysis. It is not an AI provider.
 * Explicit statements can be confirmed; ambiguous statements never are.
 */
export class MockRequirementAnalysisService implements RequirementAnalysisService {
  async analyze(requestText: string): Promise<Requirement[]> {
    await new Promise((resolve) => setTimeout(resolve, 350));

    const statements = splitStatements(requestText);
    const requirements: Requirement[] = [];

    statements.forEach((statement, index) => {
      if (!explicitWords.test(statement) && !ambiguousWords.test(statement)) return;

      const evidence: EvidenceSource = {
        id: `demo-evidence-${index + 1}`,
        kind: "original_request",
        quote: statement,
        author: "Client request",
        createdAt: "Just now",
      };
      const isAmbiguous = ambiguousWords.test(statement) || statement.includes("?");

      requirements.push({
        id: `demo-requirement-${index + 1}`,
        title: titleFor(statement, index),
        detail: statement,
        status: isAmbiguous ? "unclear" : "confirmed",
        evidence: [evidence],
      });
    });

    if (!/cancel|amend|change order/i.test(requestText)) {
      requirements.push({
        id: "demo-missing-order-changes",
        title: "Order cancellation or amendment policy",
        detail: "Not stated in the request. Ask before treating this as part of the scope.",
        status: "missing",
        evidence: [],
      });
    }

    return requirements;
  }
}

export const demoAnalysisService = new MockRequirementAnalysisService();
