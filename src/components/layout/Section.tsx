import type { ReactNode } from "react";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  label?: string;
  className?: string;
  containerSize?: "default" | "wide";
  children: ReactNode;
};

// Default to "wide" (max-w-4xl) so every section's left edge lines up with
// Hero / Navbar / Footer / Projects. The narrower max-w-3xl is opt-in for
// reading-density passages.
export function Section({
  id,
  label,
  className,
  containerSize = "wide",
  children,
}: Props) {
  return (
    <section
      id={id}
      // scroll-mt-16 keeps anchor scrolls clear of the sticky Navbar (h-14).
      // snap-start: scroll-snap boundary. border-b: thin divider between sections.
      className={cn(
        "snap-start scroll-mt-16 border-b border-line py-24 md:py-32",
        className,
      )}
    >
      <Container size={containerSize}>
        {label ? (
          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-text-subtle">
            {label}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
