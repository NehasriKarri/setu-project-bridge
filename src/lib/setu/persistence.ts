import type { Project } from "./types";

const STORAGE_KEY = "setu.demo.projects.v1";
const ACTIVE_PROJECT_KEY = "setu.demo.active-project.v1";

/** Replace this interface with a remote repository when real persistence is added. */
export interface ProjectPersistence {
  listSnapshot(): Project[];
  hydrate(): Project[];
  saveProject(project: Project): void;
  replaceAll(projects: Project[]): void;

  loadActiveProjectId(): string | null;

  saveActiveProjectId(projectId: string): void;
}

function isProjectList(value: unknown): value is Project[] {
  if (!Array.isArray(value)) return false;
  return value.every((item) => {
    if (typeof item !== "object" || item === null) return false;
    const project = item as Record<string, unknown>;
    return (
      typeof project.id === "string" &&
      typeof project.name === "string" &&
      typeof project.originalRequest === "string" &&
      Array.isArray(project.requirements) &&
      Array.isArray(project.questions) &&
      Array.isArray(project.blueprint) &&
      Array.isArray(project.milestones) &&
      Array.isArray(project.changeRequests) &&
      Array.isArray(project.privateNotes) &&
      typeof project.approvals === "object" &&
      project.approvals !== null
    );
  });
}

/**
 * Browser-local demo storage. Data stays in this browser and is not synced to
 * another device, account or server. The server render always starts from the
 * sample data; hydrate() reads localStorage after the app mounts.
 */
export class BrowserProjectPersistence implements ProjectPersistence {
  private projects: Project[];

  constructor(initialProjects: Project[]) {
    this.projects = initialProjects;
  }

  listSnapshot(): Project[] {
    return this.projects;
  }

  hydrate(): Project[] {
    if (typeof window === "undefined") return this.projects;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return this.projects;

      const parsed: unknown = JSON.parse(saved);
      if (isProjectList(parsed)) this.projects = parsed;
    } catch {
      // Keep the seeded demo data if storage is unavailable or invalid.
    }

    return this.projects;
  }

  saveProject(project: Project): void {
    const exists = this.projects.some((item) => item.id === project.id);
    this.projects = exists
      ? this.projects.map((item) => (item.id === project.id ? project : item))
      : [...this.projects, project];
    this.persist();
  }

  replaceAll(projects: Project[]): void {
    this.projects = projects;
    this.persist();
  }

  loadActiveProjectId(): string | null {
    if (typeof window === "undefined") return null;

    try {
      return window.localStorage.getItem(ACTIVE_PROJECT_KEY);
    } catch {
      return null;
    }
  }

  saveActiveProjectId(projectId: string): void {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem(ACTIVE_PROJECT_KEY, projectId);
    } catch {
      // Project selection remains usable in memory if storage is unavailable.
    }
  }

  private persist(): void {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.projects));
    } catch {
      // The in-memory demo remains usable if browser storage is blocked or full.
    }
  }
}
