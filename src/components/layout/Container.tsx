import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Spec §2.4: contents = max-w-3xl; Hero/Projects = max-w-4xl.
type ContainerSize = "default" | "wide";

type Props = {
  as?: Extract<ElementType, "div" | "section" | "header" | "footer" | "main" | "nav" | "article">;
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Tag = "div",
  size = "default",
  className,
  children,
}: Props) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-6 md:px-8",
        size === "wide" ? "max-w-4xl" : "max-w-3xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
