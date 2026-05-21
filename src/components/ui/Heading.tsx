import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Spec §2.3 (rev) — h2 base style: Archivo Black UPPERCASE comes from
// globals.css @layer base. Heading component overrides size/leading.
type Level = "display" | "h1" | "h2" | "h3";
type Tag = "h1" | "h2" | "h3" | "h4";

const styles: Record<Level, string> = {
  display:
    "text-4xl md:text-5xl font-bold leading-[1.1] tracking-[-0.02em]",
  // Spec §2 Typography H1 — section title style. text-h1 = clamp(56,9vw,88).
  // font-display + uppercase come from @layer base on the rendered <h2>.
  h1: "text-h1 leading-[0.95] tracking-tight",
  h2: "text-2xl font-semibold leading-[1.3] tracking-[-0.01em]",
  h3: "text-xl font-medium leading-[1.4]",
};

type Props = {
  as: Tag;
  level?: Level;
  className?: string;
  /** Adds the spec §2 mint dot to the top-right of the heading. */
  mintDot?: boolean;
  children: ReactNode;
};

export function Heading({
  as: Tag,
  level,
  className,
  mintDot,
  children,
}: Props) {
  const resolved: Level =
    level ?? (Tag === "h1" ? "h1" : Tag === "h2" ? "h2" : "h3");
  return (
    <Tag className={cn(styles[resolved], className)}>
      {children}
      {mintDot ? (
        <span
          aria-hidden
          className="ml-2 inline-block h-[0.4em] w-[0.4em] rounded-full bg-mint align-top"
        />
      ) : null}
    </Tag>
  );
}
