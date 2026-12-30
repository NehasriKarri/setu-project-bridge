import { afterEach, describe, expect, it } from "vitest";
import { demoProjects } from "@/lib/setu/demo-data";
import { BrowserProjectPersistence } from "@/lib/setu/persistence";

const STORAGE_KEY = "setu.demo.projects.v1";

afterEach(() => {
  window.localStorage.clear();
});

describe("BrowserProjectPersistence", () => {
  it("starts with the seeded sample when no browser data exists", () => {
    const persistence = new BrowserProjectPersistence(demoProjects);

    expect(persistence.hydrate()).toEqual(demoProjects);
  });

  it("restores project changes saved in this browser", () => {
    const persistence = new BrowserProjectPersistence(demoProjects);
    const updatedProject = { ...demoProjects[0]!, name: "Updated sample project" };

    persistence.saveProject(updatedProject);

    const restored = new BrowserProjectPersistence(demoProjects).hydrate();
    expect(restored[0]?.name).toBe("Updated sample project");
  });

  it("falls back to sample data when stored JSON is invalid", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not valid json");

    const persistence = new BrowserProjectPersistence(demoProjects);

    expect(persistence.hydrate()).toEqual(demoProjects);
  });

  it("replaces saved projects when the demo is reset", () => {
    const persistence = new BrowserProjectPersistence(demoProjects);
    persistence.replaceAll([]);

    const restored = new BrowserProjectPersistence(demoProjects).hydrate();

    expect(restored).toEqual([]);
  });
});
