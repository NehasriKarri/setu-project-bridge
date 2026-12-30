import { createContext, useContext, useState, type ReactNode } from "react";
import { demoAnalysisService } from "./analysis";
import { demoProjects } from "./demo-data";
import { InMemoryProjectPersistence } from "./persistence";
import type {
  ApprovalDecision,
  BlueprintSection,
  ChangeRequest,
  MilestoneStatus,
  NewProjectInput,
  PrivateNote,
  Project,
  Role,
} from "./types";

interface WorkspaceContextValue {
  projects: Project[];
  activeProject: Project | undefined;
  activeProjectId: string;
  selectProject: (projectId: string) => void;
  createProject: (input: NewProjectInput) => Promise<Project>;
  updateRequest: (projectId: string, requestText: string) => void;
  addQuestion: (projectId: string, question: string, requirementId?: string) => void;
  answerQuestion: (projectId: string, questionId: string, answer: string) => void;
  updateBlueprintSection: (
    projectId: string,
    sectionId: string,
    content: string,
    role: Role,
  ) => void;
  addBlueprintSection: (projectId: string, title: string, content: string, role: Role) => void;
  setApproval: (projectId: string, role: Role, decision: ApprovalDecision) => void;
  updateMilestone: (projectId: string, milestoneId: string, status: MilestoneStatus) => void;
  addChangeRequest: (projectId: string, title: string, detail: string, role: Role) => void;
  addPrivateNote: (projectId: string, content: string) => void;
  resetDemo: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function nowLabel(): string {
  return "Just now";
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [persistence] = useState(() => new InMemoryProjectPersistence(demoProjects));
  const [projects, setProjects] = useState<Project[]>(() => persistence.listSnapshot());
  const [activeProjectId, setActiveProjectId] = useState(demoProjects[0]?.id ?? "");

  const activeProject = projects.find((project) => project.id === activeProjectId) ?? projects[0];

  function updateProject(projectId: string, updater: (project: Project) => Project): void {
    const current = projects.find((project) => project.id === projectId);
    if (!current) return;
    const updated = updater(current);
    persistence.saveProject(updated);
    setProjects((items) => items.map((item) => (item.id === projectId ? updated : item)));
  }

  async function createProject(input: NewProjectInput): Promise<Project> {
    const requirements = await demoAnalysisService.analyze(input.requestText);
    const project: Project = {
      id: `project-${Date.now()}`,
      name: input.name.trim(),
      clientName: "Demo client",
      clientOrganisation: "New client project",
      developerName: "Arjun Mehta",
      createdAt: nowLabel(),
      originalRequest: input.requestText.trim(),
      requestText: input.requestText.trim(),
      requestEdited: false,
      requirements,
      questions: [],
      blueprint: [],
      approvals: { client: "pending", developer: "pending" },
      milestones: [],
      changeRequests: [],
      privateNotes: [],
    };
    persistence.saveProject(project);
    setProjects((items) => [...items, project]);
    setActiveProjectId(project.id);
    return project;
  }

  function updateRequest(projectId: string, requestText: string): void {
    updateProject(projectId, (project) => ({
      ...project,
      requestText: requestText.trim(),
      requestEdited: true,
    }));
  }

  function addQuestion(projectId: string, question: string, requirementId?: string): void {
    updateProject(projectId, (project) => ({
      ...project,
      questions: [
        ...project.questions,
        {
          id: `question-${Date.now()}`,
          question: question.trim(),
          ...(requirementId ? { requirementId } : {}),
          askedBy: project.developerName,
          createdAt: nowLabel(),
        },
      ],
    }));
  }

  function answerQuestion(projectId: string, questionId: string, answer: string): void {
    updateProject(projectId, (project) => {
      const question = project.questions.find((item) => item.id === questionId);
      if (!question) return project;
      const answeredAt = nowLabel();
      const updatedQuestion = {
        ...question,
        answer: answer.trim(),
        answeredBy: project.clientName,
        answeredAt,
      };
      const requirements = project.requirements.map((requirement) => {
        if (requirement.id !== question.requirementId) return requirement;
        const clarification = answer.trim();
        const stillUnclear = /\\b(maybe|perhaps|possibly|not sure|undecided|haven't decided|have not decided|could|might|unsure)\\b/i.test(clarification);
        return {
          ...requirement,
          // A direct, non-hedged client answer resolves the linked item in this demo.
          // Hedged answers remain Unclear; the original request is never overwritten.
          status: stillUnclear ? requirement.status : "confirmed",
          evidence: [
            ...requirement.evidence,
            {
              id: `evidence-${questionId}-${Date.now()}`,
              kind: "client_clarification" as const,
              quote: clarification,
              author: `${project.clientName} · clarification answer`,
              createdAt: answeredAt,
            },
          ],
        };
      });
      return {
        ...project,
        requirements,
        questions: project.questions.map((item) =>
          item.id === questionId ? updatedQuestion : item,
        ),
      };
    });
  }

  function updateBlueprintSection(
    projectId: string,
    sectionId: string,
    content: string,
    role: Role,
  ): void {
    updateProject(projectId, (project) => ({
      ...project,
      blueprint: project.blueprint.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              content: content.trim(),
              provenance: "user_edit",
              lastEditedBy: role,
              sourceQuote:
                "Edited manually in this demo. The previous source quote is no longer authoritative.",
            }
          : section,
      ),
    }));
  }

  function addBlueprintSection(
    projectId: string,
    title: string,
    content: string,
    role: Role,
  ): void {
    const section: BlueprintSection = {
      id: `blueprint-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      provenance: "user_edit",
      sourceQuote: "Added manually in this demo; no original source quote.",
      lastEditedBy: role,
    };
    updateProject(projectId, (project) => ({
      ...project,
      blueprint: [...project.blueprint, section],
    }));
  }

  function setApproval(projectId: string, role: Role, decision: ApprovalDecision): void {
    updateProject(projectId, (project) => ({
      ...project,
      approvals: { ...project.approvals, [role]: decision },
    }));
  }

  function updateMilestone(projectId: string, milestoneId: string, status: MilestoneStatus): void {
    updateProject(projectId, (project) => ({
      ...project,
      milestones: project.milestones.map((milestone) =>
        milestone.id === milestoneId ? { ...milestone, status } : milestone,
      ),
    }));
  }

  function addChangeRequest(projectId: string, title: string, detail: string, role: Role): void {
    const changeRequest: ChangeRequest = {
      id: `change-${Date.now()}`,
      title: title.trim(),
      detail: detail.trim(),
      requestedBy: role,
      status: "open",
      createdAt: nowLabel(),
    };
    updateProject(projectId, (project) => ({
      ...project,
      changeRequests: [...project.changeRequests, changeRequest],
    }));
  }

  function addPrivateNote(projectId: string, content: string): void {
    const note: PrivateNote = {
      id: `note-${Date.now()}`,
      content: content.trim(),
      author: "Arjun Mehta",
      createdAt: nowLabel(),
    };
    updateProject(projectId, (project) => ({
      ...project,
      privateNotes: [...project.privateNotes, note],
    }));
  }

  function resetDemo(): void {
    persistence.replaceAll(demoProjects);
    setProjects(demoProjects);
    setActiveProjectId(demoProjects[0]?.id ?? "");
  }

  return (
    <WorkspaceContext.Provider
      value={{
        projects,
        activeProject,
        activeProjectId,
        selectProject: setActiveProjectId,
        createProject,
        updateRequest,
        addQuestion,
        answerQuestion,
        updateBlueprintSection,
        addBlueprintSection,
        setApproval,
        updateMilestone,
        addChangeRequest,
        addPrivateNote,
        resetDemo,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return context;
}
