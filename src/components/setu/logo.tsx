import { cn } from "@/lib/utils";

interface SetuLogoProps {
  className?: string;
  size?: "default" | "large";
}

export function SetuLogo({ className, size = "default" }: SetuLogoProps) {
  const large = size === "large";

  return (
    <img
      src="/setu-logo.png"
      alt="SETU — Ideas connected. Projects understood."
      className={cn(
        "h-auto shrink-0 object-contain",
        large ? "w-[min(88vw,760px)]" : "w-[170px] sm:w-[190px]",
        className,
      )}
    />
  );
}
