import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { ProjectWorkspace } from "@/components/setu/project-workspace";
import { parseWorkspaceTab, type WorkspaceTab } from "@/components/setu/workspace-shell";

export const Route = createFileRoute("/developer")({
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Developer Portal · SETU" },
      {
        name: "description",
        content: "Review request evidence, clarify scope and agree a project blueprint in SETU.",
      },
      { property: "og:title", content: "Developer Portal · SETU" },
      {
        property: "og:description",
        content: "Turn an unstructured request into an evidence-backed project blueprint.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DeveloperPortal,
});

function DeveloperPortal() {
  const navigate = useNavigate();
  const activeTab = parseWorkspaceTab(Route.useSearch().tab);
  const onTabChange = (tab: WorkspaceTab) => navigate({ to: "/developer", search: { tab } });
  return <ProjectWorkspace role="developer" activeTab={activeTab} onTabChange={onTabChange} />;
}
