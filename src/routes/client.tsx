import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { ProjectWorkspace } from "@/components/setu/project-workspace";
import { parseWorkspaceTab, type WorkspaceTab } from "@/components/setu/workspace-shell";

export const Route = createFileRoute("/client")({
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Client Portal · SETU" },
      {
        name: "description",
        content:
          "Review your request, answer questions and approve a shared project blueprint in SETU.",
      },
      { property: "og:title", content: "Client Portal · SETU" },
      {
        property: "og:description",
        content: "Review a request, answer questions and approve a shared project blueprint.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClientPortal,
});

function ClientPortal() {
  const navigate = useNavigate();
  const activeTab = parseWorkspaceTab(Route.useSearch().tab);
  const onTabChange = (tab: WorkspaceTab) => navigate({ to: "/client", search: { tab } });
  return <ProjectWorkspace role="client" activeTab={activeTab} onTabChange={onTabChange} />;
}
