import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Code2,
  FileText,
  GitBranch,
  MessageSquareText,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { SetuLogo } from "@/components/setu/logo";
import { useWorkspace } from "@/lib/setu/workspace";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SETU · Client and developer collaboration demo" },
      {
        name: "description",
        content:
          "A frontend demo for reviewing client requests, keeping evidence visible and agreeing a project blueprint.",
      },
      { property: "og:title", content: "SETU · Client and developer collaboration demo" },
      {
        property: "og:description",
        content: "A student hackathon demo for client and developer collaboration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { projects } = useWorkspace();
  const project = projects[0];

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <SetuLogo />
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" /> Student
          hackathon demo
        </span>
      </header>
      <main className="mx-auto max-w-[1400px] px-5 pb-16 sm:px-8 lg:px-12">
        <section className="grid items-center gap-12 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20 lg:py-20">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.16em] text-primary">
              <GitBranch className="h-4 w-4" aria-hidden="true" /> Client and developer
              collaboration demo
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[1.04] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-7xl">
              Turn a client request into a shared project blueprint.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
              This demo lets a client and developer review the same request, keep source quotes
              attached, ask questions and approve a blueprint before tasks begin.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Link
                to="/client"
                search={{ tab: "overview" }}
                className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-xl bg-primary/10 p-3 text-primary">
                    <UserRound className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-6 text-lg font-semibold text-foreground">Client Portal</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Share your request, answer questions and approve the blueprint.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Enter as client <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
              <Link
                to="/developer"
                search={{ tab: "overview" }}
                className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-xl bg-accent p-3 text-accent-foreground">
                    <Code2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-6 text-lg font-semibold text-foreground">Developer Portal</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Review evidence, ask questions and edit the project blueprint.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Enter as developer <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              Demo role selection only. No accounts, authentication or external services are
              connected.
            </p>
          </div>
          <div className="relative">
            <div
              className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-accent/40 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="border-b border-border bg-secondary/45 px-5 py-4 sm:px-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    How the demo works
                  </span>
                  <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                    Source quotes stay visible
                  </span>
                </div>
              </div>
              <div className="space-y-1 p-5 sm:p-7">
                <div className="rounded-xl border border-border bg-background p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <FileText className="h-4 w-4 text-primary" aria-hidden="true" /> Original client
                    request
                  </div>
                  <p className="mt-3 text-sm leading-6 text-foreground/85">
                    “We need a wholesale portal for approved stockists. We have not decided whether
                    they should see live inventory.”
                  </p>
                </div>
                <div className="flex items-center gap-3 py-2 pl-5">
                  <span className="h-8 w-px bg-primary/40" aria-hidden="true" />
                  <span className="text-xs text-muted-foreground">Evidence stays attached</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-success/20 bg-success/5 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-success">
                      <Check className="h-4 w-4" aria-hidden="true" /> Confirmed
                    </div>
                    <p className="mt-2 text-sm leading-6 text-foreground">
                      Wholesale catalogue access
                    </p>
                  </div>
                  <div className="rounded-xl border border-warning/20 bg-warning/5 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-warning">
                      <MessageSquareText className="h-4 w-4" aria-hidden="true" /> Unclear
                    </div>
                    <p className="mt-2 text-sm leading-6 text-foreground">
                      Live inventory visibility
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 py-2 pl-5">
                  <span className="h-8 w-px bg-primary/40" aria-hidden="true" />
                  <span className="text-xs text-muted-foreground">
                    Answers are stored as separate evidence
                  </span>
                </div>
                <div className="rounded-xl border border-primary/25 bg-primary/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Agreed blueprint
                  </div>
                  <p className="mt-2 text-sm leading-6 text-foreground">
                    A plan both sides can review, edit and explicitly approve.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {project && (
          <section className="mt-4 rounded-2xl border border-border bg-secondary/45 p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Ready to explore
                </p>
                <h2 className="mt-2 text-lg font-semibold text-foreground">{project.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  The included sample has requirements, questions, approvals and milestones.
                </p>
              </div>
              <Link
                to="/developer"
                search={{ tab: "analysis" }}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Open sample project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
      </main>
      <footer className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground sm:px-8">
        SETU · student hackathon demo. Local data only.
      </footer>
    </div>
  );
}
