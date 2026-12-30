import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  CircleHelp,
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
      { title: "SETU — Make the brief make sense" },
      {
        name: "description",
        content:
          "A shared space for clients and developers to turn a first request into a clear, evidence-backed project blueprint.",
      },
      { property: "og:title", content: "SETU — Make the brief make sense" },
      {
        property: "og:description",
        content: "From first request to a plan both sides understand.",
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
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="setu-intro fixed inset-0 z-[100] flex items-center justify-center bg-[#f5f0e7] text-[#39251f]"
      >
        <div className="setu-intro-frame absolute inset-5 border border-[#39251f]/15 sm:inset-8" />
        <div className="relative flex flex-col items-center px-6 text-center">
          <p className="setu-intro-kicker text-[10px] font-semibold uppercase tracking-[0.32em] text-[#986044]">
            A clearer way to begin
          </p>
          <div className="setu-intro-brand mt-8 flex items-center gap-3">
            <svg
              aria-hidden="true"
              className="h-12 w-12 text-[#986044] sm:h-14 sm:w-14"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M5 23.5h22M8 23.5V13m16 10.5V13M5 13h22"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path d="M8 13c2.5-5.3 13.5-5.3 16 0" stroke="currentColor" strokeWidth="1.7" />
              <path d="M12 13v5m8-5v5" stroke="currentColor" strokeWidth="1.7" />
            </svg>
            <span className="font-display text-5xl font-semibold tracking-[0.16em] sm:text-6xl">
              SETU
            </span>
          </div>
          <div className="setu-intro-rule mt-8 h-px w-0 bg-[#986044]" />
          <p className="setu-intro-tagline mt-5 font-display text-xl italic text-[#725344] sm:text-2xl">
            From first thought to shared direction.
          </p>
          <span className="setu-intro-index mt-12 text-[9px] font-medium uppercase tracking-[0.28em] text-[#986044]/75">
            Client · Developer · One understanding
          </span>
        </div>
        <span className="setu-intro-corner absolute bottom-8 left-10 text-[9px] uppercase tracking-[0.22em] text-[#986044]/65">
          Make the brief make sense
        </span>
        <span className="setu-intro-corner absolute bottom-8 right-10 text-[9px] uppercase tracking-[0.22em] text-[#986044]/65">
          Est. for better beginnings
        </span>
      </div>
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-14">
        <SetuLogo />
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />A collaboration workspace
          </span>
          <span className="rounded-full border border-border px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
            Demo
          </span>
        </div>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-20 pt-10 sm:px-8 md:pt-16 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16 lg:px-14 lg:pb-28 lg:pt-20">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              Where intent meets execution
            </p>
            <h1 className="mt-7 max-w-[720px] font-display text-[clamp(3.4rem,7vw,6.8rem)] leading-[0.94] tracking-[-0.055em] text-foreground">
              Good projects start with <span className="italic text-primary">understanding.</span>
            </h1>
            <p className="mt-8 max-w-[510px] text-base leading-8 text-muted-foreground sm:text-lg">
              SETU brings clients and developers onto the same page — turning scattered
              conversations into a clear plan, with every decision and open question accounted for.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/client"
                search={{ tab: "overview" }}
                className="group inline-flex min-h-14 items-center justify-between gap-8 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/15"
              >
                Start as a client
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-foreground/15 transition-transform group-hover:translate-x-1">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
              <Link
                to="/developer"
                search={{ tab: "overview" }}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-card"
              >
                <Code2 className="h-4 w-4 text-primary" aria-hidden="true" />
                Explore as a developer
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3 text-xs leading-5 text-muted-foreground">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              </span>
              One shared blueprint. Clear decisions. No guesswork hidden in the fine print.
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">
            <div className="relative rounded-[1.5rem] border border-border/80 bg-card p-3 shadow-[0_24px_65px_-44px_rgba(67,43,31,0.32)] sm:p-5">
              <div className="overflow-hidden rounded-[1.4rem] border border-border bg-background">
                <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-7">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Project brief</p>
                      <p className="text-[11px] text-muted-foreground">Northstar Trade Portal</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    In review
                  </span>
                </div>

                <div className="space-y-5 p-5 sm:p-7">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      The original request
                    </p>
                    <blockquote className="mt-3 border-l-2 border-primary pl-4 font-display text-xl leading-8 text-foreground sm:text-2xl">
                      “We need a wholesale portal for approved stockists. We haven't decided whether
                      they should see live inventory.”
                    </blockquote>
                    <p className="mt-3 text-[11px] text-muted-foreground">
                      Client message · Source preserved
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-success/25 bg-success/5 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-success">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Confirmed
                      </div>
                      <p className="mt-3 text-sm font-medium leading-6">
                        Access for approved stockists
                      </p>
                      <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                        Explicitly stated in the brief
                      </p>
                    </div>
                    <div className="rounded-2xl border border-warning/25 bg-warning/5 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-warning">
                        <CircleHelp className="h-4 w-4" aria-hidden="true" />
                        Needs a decision
                      </div>
                      <p className="mt-3 text-sm font-medium leading-6">
                        Live inventory visibility
                      </p>
                      <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                        Question raised, not assumed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-secondary/70 p-3.5">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-card text-primary">
                      <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold">A clarification is waiting</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        The client can answer without losing the original context.
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                        The outcome
                      </p>
                      <p className="mt-1 font-display text-xl">
                        A plan both sides can stand behind.
                      </p>
                    </div>
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:px-4">
                <span>From conversation</span>
                <span className="h-px flex-1 mx-4 bg-border" />
                <span>To clarity</span>
              </div>
            </div>
            <div className="absolute -bottom-7 -right-2 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:block lg:-right-7">
              <p className="font-display text-2xl leading-none text-primary">01</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Shared understanding
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/45">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-14 lg:py-20">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                A better beginning
              </p>
              <h2 className="mt-5 max-w-md font-display text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                Less back-and-forth. <span className="italic">More forward motion.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
                The important details shouldn't disappear between a conversation and a build. SETU
                gives both sides a place to make them visible.
              </p>
              <a
                href="#choose-a-side"
                className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary hover:gap-3"
              >
                Explore the demo <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-0 sm:grid-cols-3">
              <article className="border-t border-border py-6 sm:border-l sm:border-t-0 sm:px-6 sm:py-2">
                <span className="font-display text-4xl text-primary">01</span>
                <h3 className="mt-5 text-base font-semibold">Bring the context</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Start with the client's actual request, not a developer's guess at what it means.
                </p>
              </article>
              <article className="border-t border-border py-6 sm:border-l sm:border-t-0 sm:px-6 sm:py-2">
                <span className="font-display text-4xl text-primary">02</span>
                <h3 className="mt-5 text-base font-semibold">Make gaps visible</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Separate what's confirmed from what's unclear or still missing.
                </p>
              </article>
              <article className="border-t border-border py-6 sm:border-l sm:border-t-0 sm:px-6 sm:py-2">
                <span className="font-display text-4xl text-primary">03</span>
                <h3 className="mt-5 text-base font-semibold">Agree before building</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Shape the blueprint together, then record each side's approval.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="choose-a-side"
          className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Step into the workspace
              </p>
              <h2 className="mt-4 font-display text-4xl tracking-[-0.04em] sm:text-5xl">
                Two perspectives. One plan.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Try both sides of the same sample project. Your actions are shared between the two
              demo portals.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Link
              to="/client"
              search={{ tab: "overview" }}
              className="group relative overflow-hidden rounded-[1.25rem] border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg sm:p-9"
            >
              <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full border border-primary/10 transition-transform duration-500 group-hover:scale-125" />
              <div className="relative flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <UserRound className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="relative mt-12">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  For the client
                </p>
                <h3 className="mt-3 font-display text-3xl">Your idea, clearly understood.</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                  Share the brief, respond to questions, review the proposed scope and approve the
                  plan.
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Enter client portal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              to="/developer"
              search={{ tab: "overview" }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 sm:p-9"
            >
              <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full border border-primary/10 transition-transform duration-500 group-hover:scale-125" />
              <div className="relative flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="relative mt-12">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  For the developer
                </p>
                <h3 className="mt-3 font-display text-3xl">The detail behind the brief.</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                  Inspect the evidence, surface missing decisions, shape the blueprint and track the
                  next steps.
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Enter developer portal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>

          {project && (
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-secondary/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-muted-foreground">
                  Your demo project
                </p>
                <p className="mt-1 text-base font-semibold">{project.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  A ready-to-explore example with requirements, clarifications and approvals.
                </p>
              </div>
              <Link
                to="/developer"
                search={{ tab: "analysis" }}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-xs font-semibold text-background transition-opacity hover:opacity-85"
              >
                Open sample project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
          <SetuLogo />
          <p>Built to make the first conversation a better foundation.</p>
          <p>Hackathon demo · Local sample data</p>
        </div>
      </footer>
    </div>
  );
}
