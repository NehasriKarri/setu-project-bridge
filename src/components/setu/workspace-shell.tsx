import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, CircleDot, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "@/lib/setu/workspace";
import { projectPhase } from "@/lib/setu/project-utils";
import type { Role } from "@/lib/setu/types";
import { cn } from "@/lib/utils";
import { SetuLogo } from "./logo";
import { RoleSwitch } from "./role-switch";

export type WorkspaceTab =
  | "overview"
  | "request"
  | "analysis"
  | "questions"
  | "blueprint"
  | "milestones"
  | "changes"
  | "notes";

const clientTabs: { id: WorkspaceTab; label: string }[] = [
  { id: "overview", label: "Home" },
  { id: "request", label: "Project request" },
  { id: "questions", label: "Clarifications" },
  { id: "blueprint", label: "Project plan" },
];

const developerTabs: { id: WorkspaceTab; label: string }[] = [
  { id: "overview", label: "Home" },
  { id: "analysis", label: "Project request" },
  { id: "questions", label: "Clarifications" },
  { id: "blueprint", label: "Project plan" },
];

