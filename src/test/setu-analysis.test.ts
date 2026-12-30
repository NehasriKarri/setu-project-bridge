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

  it("extracts all eight CampusConnect features from a numbered list", async () => {
    const service = new MockRequirementAnalysisService();

    const requirements = await service.analyze(`
We need a web application called CampusConnect for SRM students.

The platform should include:
1. Student registration, login and profile management.
2. A homepage displaying upcoming campus events and announcements.
3. Event discovery with search and category filters.
4. Event registration for students.
5. A club portal where clubs can submit events for administrator approval.
6. An admin dashboard to manage students, clubs, events and announcements.
7. QR-based attendance tracking for registered students.
8. Email notifications for event registration confirmations and important updates.

Some implementation details, including the email notification provider and QR validation approach, are yet to be decided.
    `);

    const confirmed = requirements.filter((requirement) => requirement.status === "confirmed");

    expect(confirmed.map((requirement) => requirement.title)).toEqual(
      expect.arrayContaining([
        "Student accounts and profiles",
        "Campus homepage",
        "Event discovery",
        "Event registration",
        "Club portal",
        "Admin dashboard",
        "QR attendance tracking",
        "Email notifications",
      ]),
    );

    expect(confirmed.length).toBeGreaterThanOrEqual(8);

    expect(
      requirements.some((requirement) => requirement.title.includes("Order cancellation")),
    ).toBe(false);
  });

  it("separates the email provider and QR validation decisions", async () => {
    const service = new MockRequirementAnalysisService();

    const requirements = await service.analyze(
      "Some implementation details, including the email notification provider and QR validation approach, are yet to be decided.",
    );

    const email = requirements.find(
      (requirement) => requirement.title === "Email notification provider",
    );

    const qr = requirements.find((requirement) => requirement.title === "QR validation approach");

    expect(email?.status).toBe("unclear");
    expect(qr?.status).toBe("unclear");
    expect(email?.evidence[0]?.quote).toContain("email notification provider");
    expect(qr?.evidence[0]?.quote).toContain("QR validation approach");
  });
});
