import type { EvidenceSource, Requirement } from "./types";

export interface RequirementAnalysisService {
  analyze(requestText: string): Promise<Requirement[]>;
}

const ambiguousWords =
  /\b(maybe|perhaps|possibly|unsure|not sure|haven't decided|have not decided|not decided|yet to be decided|undecided|could|might)\b/i;

const explicitWords = /\b(needs?|want|would like|should|must|please|require|required)\b/i;

const listMarker = /^(?:[-*•]|\d+[.)]|\d+\\\.)\s+/;

function titleFor(statement: string, index: number): string {
  const lower = statement.toLowerCase();

  if (/yet to be decided|not decided|undecided|not sure|unsure/.test(lower)) {
    if (lower.includes("email")) return "Email notification provider";
    if (lower.includes("qr")) return "QR validation approach";
  }
  if (lower.includes("catalogue") || lower.includes("catalog")) return "Catalogue access";
  if (lower.includes("inventory")) return "Inventory visibility";
  if (lower.includes("timeline") || /\bweeks?\b/.test(lower)) return "Delivery timeline";
  if (lower.includes("qr")) return "QR attendance tracking";
  if (lower.includes("email")) return "Email notifications";
  if (lower.includes("club portal")) return "Club portal";
  if (lower.includes("clubs can submit")) return "Club event submissions";
  if (lower.includes("admin dashboard")) return "Admin dashboard";
  if (lower.includes("homepage")) return "Campus homepage";
  if (lower.includes("event discovery") || lower.includes("category filters")) {
    return "Event discovery";
  }
  if (lower.includes("event registration")) return "Event registration";
  if (lower.includes("registration") || lower.includes("login") || lower.includes("profile")) {
    return "Student accounts and profiles";
  }
  if (lower.includes("responsive interface") || lower.includes("desktop and mobile")) {
    return "Responsive interface";
  }
  if (lower.includes("focus on") || lower.includes("srm students")) return "Initial audience";
  if (lower.includes("payments") || lower.includes("payment support")) return "Event payments";
  if (lower.includes("web application")) return "Application purpose";

  if (/yet to be decided|not decided|undecided|not sure/.test(lower)) {
    return "Open implementation decisions";
  }

  return `Client statement ${index + 1}`;
}

interface CandidateStatement {
  quote: string;
  content: string;
  inheritedExplicit: boolean;
}

function getCandidateStatements(requestText: string): CandidateStatement[] {
  const candidates: CandidateStatement[] = [];
  let explicitListContext = false;

  for (const rawLine of requestText.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (!line) {
      explicitListContext = false;
      continue;
    }

    const marker = line.match(listMarker);

    if (marker) {
      candidates.push({
        quote: line,
        content: line.slice(marker[0].length).trim(),
        inheritedExplicit: explicitListContext,
      });
      continue;
    }

    if (line.endsWith(":")) {
      explicitListContext = explicitWords.test(line);
      continue;
    }

    explicitListContext = false;

    const sentences = line.match(/[^.!?]+(?:[.!?]+|$)/g) ?? [line];

    for (const sentence of sentences) {
      const quote = sentence.trim();
      if (quote) {
        candidates.push({
          quote,
          content: quote,
          inheritedExplicit: false,
        });
      }
    }
  }

  return candidates;
}

function expandFeatureListCandidate(candidate: CandidateStatement): CandidateStatement[] {
  const match = candidate.content.match(/\b(?:should|must)\s+include\s+(.+?)\s*$/i);

  if (!match) return [candidate];

  const items = match[1]
    .replace(/[.!?]+$/, "")
    .split(/,\s*/)
    .flatMap((item, index, all) => (index === all.length - 1 ? item.split(/\s+and\s+/i) : [item]))
    .map((item) => item.trim())
    .filter(Boolean);

  if (items.length < 2) return [candidate];

  return items.map((content) => ({
    quote: candidate.quote,
    content,
    inheritedExplicit: true,
  }));
}

function expandAmbiguousCandidate(candidate: CandidateStatement): CandidateStatement[] {
  const match = candidate.content.match(
    /\bincluding\s+(?:the\s+)?(.+?)\s+and\s+(.+?)(?:,\s*|\s+)(?:are|is)\s+(yet to be decided|not decided|undecided|not sure)\b/i,
  );

  if (!match) return [candidate];

  const [, firstDecision, secondDecision, uncertainty] = match;

  return [firstDecision, secondDecision].map((decision) => ({
    quote: candidate.quote,
    content: `${decision} is ${uncertainty}`,
    inheritedExplicit: candidate.inheritedExplicit,
  }));
}

/**
 * Deterministic local demo analysis. It is not an AI provider.
 * Explicit statements can be confirmed; ambiguous statements never are.
 * Missing scope is represented generically, without inventing a domain-specific
 * requirement or attaching a source quote that was never provided.
 */
export class MockRequirementAnalysisService implements RequirementAnalysisService {
  async analyze(requestText: string): Promise<Requirement[]> {
    await new Promise((resolve) => setTimeout(resolve, 350));

    const candidates = getCandidateStatements(requestText)
      .flatMap(expandFeatureListCandidate)
      .flatMap(expandAmbiguousCandidate);
    const requirements: Requirement[] = [];

    candidates.forEach((candidate, index) => {
      const isAmbiguous = ambiguousWords.test(candidate.content) || candidate.content.includes("?");

      const isStatedTimeline = /\b(timeline|delivery date|deadline)\b/i.test(candidate.content);

      if (
        !explicitWords.test(candidate.content) &&
        !candidate.inheritedExplicit &&
        !isStatedTimeline &&
        !isAmbiguous
      ) {
        return;
      }

      const evidence: EvidenceSource = {
        id: `demo-evidence-${index + 1}`,
        kind: "original_request",
        quote: candidate.quote,
        author: "Client request",
        createdAt: "Just now",
      };

      requirements.push({
        id: `demo-requirement-${index + 1}`,
        title: titleFor(candidate.content, index),
        detail: candidate.content,
        status: isAmbiguous ? "unclear" : "confirmed",
        evidence: [evidence],
      });
    });

    requirements.push({
      id: "demo-missing-open-decisions",
      title: "Additional scope decisions",
      detail:
        "The request may not cover every project detail. Review with the client and record only decisions that are genuinely needed.",
      status: "missing",
      evidence: [],
    });

    return requirements;
  }
}

export const demoAnalysisService = new MockRequirementAnalysisService();
