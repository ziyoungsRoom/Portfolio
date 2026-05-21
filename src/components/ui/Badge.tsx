import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Spec §2.7: status/스킬 chip. Greyscale-only — no color accents.
type Variant = "default" | "muted";

type Props = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function Badge({ variant = "default", className, children }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-border bg-tint px-2 py-0.5 text-xs leading-none",
        variant === "muted" ? "text-text-muted" : "text-text",
        className,
      )}
    >
      {children}
    </span>
  );
}
