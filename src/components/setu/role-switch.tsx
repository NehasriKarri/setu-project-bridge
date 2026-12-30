import { Link } from "@tanstack/react-router";
import { Code2, UserRound } from "lucide-react";
import type { Role } from "@/lib/setu/types";
import { cn } from "@/lib/utils";

export function RoleSwitch({ role }: { role: Role }) {
  return (
    <div
      className="flex items-center gap-1 rounded-lg border border-border bg-background p-1"
      aria-label="Demo role switch"
    >
      <span className="hidden px-2 text-xs text-muted-foreground sm:inline">Demo role</span>
      <Link
        to="/client"
        search={{ tab: "overview" }}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
          role === "client"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-secondary",
        )}
        aria-current={role === "client" ? "page" : undefined}
      >
        <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
        Client
      </Link>
      <Link
        to="/developer"
        search={{ tab: "overview" }}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
          role === "developer"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-secondary",
        )}
        aria-current={role === "developer" ? "page" : undefined}
      >
        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
        Developer
      </Link>
    </div>
  );
}
