# SETU

SETU is a two-sided collaboration workspace for clients and developers. It turns an unstructured client request into an agreed, traceable project blueprint before work begins. The name means a bridge between client intent and developer execution.

## Why I built this

I built SETU as a student hackathon project to explore a common collaboration problem: a client request can mix confirmed decisions, assumptions and missing information. I wanted to see whether a simple shared workspace could keep those things separate instead of turning every sentence into a task.

This version focuses on the browser workflow. The client and developer views use the same local project state, and every candidate requirement keeps its evidence visible. I deliberately left authentication, remote storage and real AI extraction out of this milestone.

## Current status

This is a **frontend-only hackathon demo** with sample data and working local interactions. It is not a complete product. There is no remote persistence, authentication, secure role-based access or live AI analysis.

## Run locally

The project uses TanStack Start, React, TypeScript, Tailwind CSS and the existing shadcn-style UI components.

```sh
bun install
bun run dev
```

Open the local URL printed by the dev server. To run the build and tests:

```sh
bun run build
bun run test
```

## Explore the demo

1. Open `/` and choose **Client Portal** or **Developer Portal**.
2. Use the visible demo role switch to move between the two views.
3. Open the Northstar Trade Portal sample project.
4. Review Confirmed, Unclear and Missing requirements and their source quotes.
5. Add a clarification question as the developer, then answer it as the client.
6. Edit the request or a blueprint section. User-edited content is labelled separately.
7. Request changes or approve the blueprint. Milestones and change requests unlock only when both roles approve.
8. Update milestone statuses as the developer and add private notes in the developer-only area.

Changes are saved in this browser's local storage, so the demo survives a refresh on the same browser. The reset icon in the project sidebar restores the original sample data. Data is not synced to another device or account.

## Architecture

- `src/lib/setu/types.ts` contains the shared typed models: `Project`, `Requirement`, `EvidenceSource`, `ClarificationQuestion`, `BlueprintSection`, `Milestone`, `ChangeRequest` and `PrivateNote`.
- `src/lib/setu/demo-data.ts` contains the seeded Northstar Ceramics project. Demo data is not loaded from a server.
- `src/lib/setu/analysis.ts` defines `RequirementAnalysisService` and a deterministic `MockRequirementAnalysisService`. The mock uses sentence and keyword rules to confirm explicit statements and keep ambiguous statements unclear. It does not call an AI model or external analysis service.
- `src/lib/setu/persistence.ts` defines `ProjectPersistence` and `BrowserProjectPersistence`. Demo changes are stored in browser local storage only; a future remote repository can replace this boundary.
- `src/lib/setu/workspace.tsx` owns the shared local project state and workflow actions used by both portals.
- `src/components/setu/` contains the reusable workspace shell, evidence components and role-specific panels.
- `src/routes/` contains the entry screen and the `/client` and `/developer` routes.

## Not implemented yet

- Real authentication, accounts, authorization or secure role-based access.
- Database or remote persistence. Browser-local demo data is not synced across devices, browsers or accounts.
- A real extraction or AI provider. The analysis service is a conservative local mock.
- Real email notifications, file uploads, payments, external integrations or deployment.
- Server-side enforcement of private notes. They are separated in the UI and state model for this demo, but are not a security boundary.
- Real-time collaboration, notifications, milestone creation and change-request resolution workflows.

The sample names, email address, dates and project details are fictional demo content.
