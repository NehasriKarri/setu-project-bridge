import { describe, expect, it } from "vitest";
import { MockRequirementAnalysisService } from "@/lib/setu/analysis";

describe("MockRequirementAnalysisService", () => {
  it("keeps explicit and ambiguous statements in different evidence states", async () => {
    const service = new MockRequirementAnalysisService();
    const requirements = await service.analyze(
      "We need a password-protected catalogue. We have not decided whether stockists should see live inventory.",
    );

    const confirmed = requirements.find((requirement) => requirement.title === "Catalogue access");
    const unclear = requirements.find(
      (requirement) => requirement.title === "Inventory visibility",
    );

    expect(confirmed?.status).toBe("confirmed");
    expect(confirmed?.evidence[0]?.quote).toContain("password-protected catalogue");
    expect(unclear?.status).toBe("unclear");
    expect(unclear?.evidence[0]?.quote).toContain("have not decided");
  });

  it("adds a missing item without inventing a source quote", async () => {
    const service = new MockRequirementAnalysisService();
    const requirements = await service.analyze("We need a client portal.");
    const missing = requirements.find((requirement) => requirement.status === "missing");

    expect(missing).toBeDefined();
    expect(missing?.evidence).toEqual([]);
  });
});
