import { cn } from "@/lib/utils";

export function SetuLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg aria-hidden="true" className="h-9 w-9 shrink-0" viewBox="0 0 40 40" fill="none">
        <rect x="2" y="2" width="36" height="36" rx="12" fill="#382B36" />
        <path
          d="M8 26.5h24M10 26.5V21m20 5.5V21M10 21c2.7-8.7 17.3-8.7 20 0"
          stroke="#F7F2E9"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M15 26.5v-5m10 5v-5" stroke="#D58A6C" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="20" cy="12" r="1.5" fill="#D7B56D" />
      </svg>
      <span className="text-[1.35rem] font-semibold tracking-[0.16em] text-foreground">SETU</span>
    </span>
  );
}
