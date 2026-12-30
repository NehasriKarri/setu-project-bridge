import type { Project, RequirementStatus } from "./types";

export function isBlueprintApproved(project: Project): boolean {
  return project.approvals.client === "approved" && project.approvals.developer === "approved";
}

export function countRequirements(project: Project, status: RequirementStatus): number {
  return project.requirements.filter((requirement) => requirement.status === status).length;
}

export function milestoneProgress(project: Project): number {
  if (project.milestones.length === 0) return 0;
  const completed = project.milestones.filter((milestone) => milestone.status === "done").length;
  return Math.round((completed / project.milestones.length) * 100);
}

export function projectPhase(project: Project): string {
  if (isBlueprintApproved(project)) return "Work in progress";
  if (project.approvals.client === "rejected" || project.approvals.developer === "rejected") {
    return "Changes requested";
  }
  return "Blueprint review";
}
