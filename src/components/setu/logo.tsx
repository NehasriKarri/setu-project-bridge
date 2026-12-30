import { cn } from "@/lib/utils";

export function SetuLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg aria-hidden="true" className="h-8 w-8 text-primary" viewBox="0 0 32 32" fill="none">
        <path d="M5 23.5h22M8 23.5V13m16 10.5V13M5 13h22" stroke="currentColor" strokeWidth="2" />
        <path d="M8 13c2.5-5.3 13.5-5.3 16 0" stroke="currentColor" strokeWidth="2" />
        <path d="M12 13v5m8-5v5" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span className="text-[1.35rem] font-semibold tracking-[0.18em] text-foreground">SETU</span>
    </span>
  );
}
