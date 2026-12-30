import { describe, expect, it } from "vitest";
import { sampleProject } from "@/lib/setu/demo-data";
import { isBlueprintApproved, milestoneProgress, projectPhase } from "@/lib/setu/project-utils";

describe("project approval rules", () => {
  it("requires both roles before execution is approved", () => {
    const clientOnly = {
      ...sampleProject,
      approvals: { client: "approved", developer: "pending" },
    } as const;

    expect(isBlueprintApproved(clientOnly)).toBe(false);
    expect(projectPhase(clientOnly)).toBe("Blueprint review");
    expect(isBlueprintApproved(sampleProject)).toBe(true);
  });

  it("calculates progress from completed milestones", () => {
    expect(milestoneProgress(sampleProject)).toBe(25);
  });
});
