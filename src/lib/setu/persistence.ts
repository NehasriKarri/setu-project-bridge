import type { Project } from "./types";

/** Replace this interface with a real repository when persistence is added. */
export interface ProjectPersistence {
  listSnapshot(): Project[];
  saveProject(project: Project): void;
  replaceAll(projects: Project[]): void;
}

/** Session-only storage. It does not survive a refresh and makes no durability claim. */
export class InMemoryProjectPersistence implements ProjectPersistence {
  private projects: Project[];

  constructor(initialProjects: Project[]) {
    this.projects = initialProjects;
  }

  listSnapshot(): Project[] {
    return this.projects;
  }

  saveProject(project: Project): void {
    const exists = this.projects.some((item) => item.id === project.id);
    this.projects = exists
      ? this.projects.map((item) => (item.id === project.id ? project : item))
      : [...this.projects, project];
  }

  replaceAll(projects: Project[]): void {
    this.projects = projects;
  }
}
