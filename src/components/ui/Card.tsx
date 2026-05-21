import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = HTMLAttributes<HTMLElement> & {
  /** Hover scale + border thicken per spec §card. Default true. */
  interactive?: boolean;
  /** Tag override for semantic correctness (e.g. "article" for project cards). */
  as?: "div" | "article" | "section";
};

// Spec §card "대안 방식 A" — 항상 2px 보더, hover는 색만 변경.
// 두께 변화로 인한 1px 시프트가 없어 scale(1.02)와 함께 깔끔하게 동작.
// bg-paper-card (not bg-white) keeps dark-mode toggle gracefully.
export function Card({
  as: Tag = "div",
  interactive = true,
  className,
  ...rest
}: Props) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border-2 border-pink-soft bg-paper-card p-6 transition-all duration-200 ease-out",
        interactive && "hover:scale-[1.02] hover:border-pink",
        className,
      )}
      {...rest}
    />
  );
}
