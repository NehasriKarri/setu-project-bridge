import type { Project } from "./types";

const originalRequest =
  "Northstar Ceramics needs a separate wholesale ordering portal for our approved stockists. Stockists should be able to browse collections and submit an order with a delivery postcode and preferred delivery week. Please email orders@northstarceramics.example when a new order arrives. We would like to launch on 18 March. We have not decided whether stockists should see live inventory. We are also unsure how much account administration we want to handle.";

const accountAnswer =
  "Please approve each stockist manually for the first version. We do not need self-service account approval.";

export const sampleProject: Project = {
  id: "northstar-trade-portal",
  name: "Northstar Trade Portal",
  clientName: "Mira Patel",
  clientOrganisation: "Northstar Ceramics",
  developerName: "Arjun Mehta",
  createdAt: "12 February 2026",
  originalRequest,
  requestText: originalRequest,
  requestEdited: false,
  requirements: [
    {
      id: "req-catalogue",
      title: "Wholesale catalogue for approved stockists",
      detail: "Approved stockists can browse Northstar collections in a separate wholesale portal.",
      status: "confirmed",
      evidence: [
        {
          id: "evidence-catalogue",
          kind: "original_request",
          quote:
            "Northstar Ceramics needs a separate wholesale ordering portal for our approved stockists.",
          author: "Mira Patel · original request",
          createdAt: "12 February 2026",
        },
      ],
    },
    {
      id: "req-order-details",
      title: "Delivery details on each order",
      detail: "An order includes a delivery postcode and a preferred delivery week.",
      status: "confirmed",
      evidence: [
        {
          id: "evidence-order-details",
          kind: "original_request",
          quote:
            "Stockists should be able to browse collections and submit an order with a delivery postcode and preferred delivery week.",
          author: "Mira Patel · original request",
          createdAt: "12 February 2026",
        },
      ],
    },
    {
      id: "req-notification",
      title: "New-order email notification",
      detail: "Northstar receives an email when a stockist submits an order.",
      status: "confirmed",
      evidence: [
        {
          id: "evidence-notification",
          kind: "original_request",
          quote: "Please email orders@northstarceramics.example when a new order arrives.",
          author: "Mira Patel · original request",
          createdAt: "12 February 2026",
        },
      ],
    },
    {
      id: "req-accounts",
      title: "Manual stockist account approval",
      detail: "The Northstar team approves each stockist before they can access the portal.",
      status: "confirmed",
      evidence: [
        {
          id: "evidence-accounts-original",
          kind: "original_request",
          quote: "We are also unsure how much account administration we want to handle.",
          author: "Mira Patel · original request",
          createdAt: "12 February 2026",
        },
        {
          id: "evidence-accounts-answer",
          kind: "client_clarification",
          quote: accountAnswer,
          author: "Mira Patel · clarification answer",
          createdAt: "14 February 2026",
        },
      ],
    },
    {
      id: "req-inventory",
      title: "Live inventory visibility",
      detail: "Whether stockists should see live inventory is still an open decision.",
      status: "unclear",
      evidence: [
        {
          id: "evidence-inventory-original",
          kind: "original_request",
          quote: "We have not decided whether stockists should see live inventory.",
          author: "Mira Patel · original request",
          createdAt: "12 February 2026",
        },
        {
          id: "evidence-inventory-suggestion",
          kind: "developer_suggestion",
          quote:
            "Developer suggestion: start with a simple availability note until live inventory is confirmed.",
          author: "Arjun Mehta · suggestion, not client confirmation",
          createdAt: "13 February 2026",
        },
      ],
    },
    {
      id: "req-cancellation",
      title: "Order cancellation or amendment policy",
      detail:
        "No cancellation or amendment policy is stated. This is a gap to clarify, not a confirmed requirement.",
      status: "missing",
      evidence: [],
    },
  ],
  questions: [
    {
      id: "question-inventory",
      requirementId: "req-inventory",
      question:
        "Should stockists see live inventory, or only a general availability note for the first version?",
      askedBy: "Arjun Mehta",
      createdAt: "13 February 2026",
    },
    {
      id: "question-accounts",
      requirementId: "req-accounts",
      question: "How should new stockist accounts be approved?",
      askedBy: "Arjun Mehta",
      createdAt: "13 February 2026",
      answer: accountAnswer,
      answeredBy: "Mira Patel",
      answeredAt: "14 February 2026",
    },
    {
      id: "question-cancellation",
      requirementId: "req-cancellation",
      question:
        "Can a stockist cancel or amend an order after submitting it? If so, what is the cutoff?",
      askedBy: "Arjun Mehta",
      createdAt: "14 February 2026",
    },
  ],
  blueprint: [
    {
      id: "blueprint-scope",
      title: "Scope",
      content:
        "Build a separate wholesale ordering portal where approved Northstar stockists can browse collections and submit orders.",
      provenance: "original_request",
      sourceQuote:
        "Northstar Ceramics needs a separate wholesale ordering portal for our approved stockists.",
    },
    {
      id: "blueprint-order",
      title: "Order details and notification",
      content:
        "Each order captures a delivery postcode and preferred delivery week. A new order triggers an email to the Northstar orders address.",
      provenance: "original_request",
      sourceQuote:
        "Stockists should be able to browse collections and submit an order with a delivery postcode and preferred delivery week.",
    },
    {
      id: "blueprint-accounts",
      title: "Account approval",
      content:
        "The Northstar team manually approves each stockist account for the first version. Self-service approval is out of scope.",
      provenance: "client_clarification",
      sourceQuote: accountAnswer,
    },
    {
      id: "blueprint-inventory",
      title: "Inventory decision",
      content:
        "Open decision: stockist inventory visibility is not confirmed. Keep the first-version choice explicit before implementation.",
      provenance: "developer_suggestion",
      sourceQuote:
        "Developer suggestion: start with a simple availability note until live inventory is confirmed.",
    },
  ],
  approvals: {
    client: "approved",
    developer: "approved",
  },
  milestones: [
    {
      id: "milestone-content",
      title: "Content and catalogue structure",
      description: "Confirm collections, product fields and the stockist ordering flow.",
      status: "done",
      dueLabel: "Complete",
    },
    {
      id: "milestone-access",
      title: "Stockist access and ordering",
      description: "Build manual account approval, catalogue browsing and order submission.",
      status: "in_progress",
      dueLabel: "Next up",
    },
    {
      id: "milestone-notifications",
      title: "Notifications and delivery details",
      description: "Connect the order notification and validate delivery details.",
      status: "not_started",
      dueLabel: "Planned",
    },
    {
      id: "milestone-launch",
      title: "Review and launch",
      description: "Run a shared review before the agreed 18 March launch target.",
      status: "not_started",
      dueLabel: "18 March",
    },
  ],
  changeRequests: [
    {
      id: "change-template",
      title: "Reusable stockist order template",
      detail:
        "Mira would like to explore letting a stockist reuse a previous order as a starting point.",
      requestedBy: "client",
      status: "open",
      createdAt: "16 February 2026",
    },
  ],
  privateNotes: [
    {
      id: "note-inventory",
      content:
        "Keep live inventory out of the first build until Mira confirms the decision. The developer suggestion is not client approval.",
      author: "Arjun Mehta",
      createdAt: "14 February 2026",
    },
  ],
};

export const demoProjects: Project[] = [sampleProject];
