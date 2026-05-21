import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

// Spec §2 button-style — pill, Space Mono caps, ink text on pink/white,
// 1px border that matches bg so hover doesn't shift outline.
const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full border " +
  "font-mono uppercase tracking-[0.02em] " +
  "transition-colors duration-200 ease-out " +
  "active:translate-y-px " +
  "disabled:opacity-45 disabled:cursor-not-allowed " +
  "no-underline hover:no-underline";

const SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-4 text-[15px]",
};

// 다크 모드 보정:
//  - pink/mint/white는 양쪽 모드에서 동일하게 노출되는 액센트 표면.
//  - text-ink와 border-ink는 토큰이 light↔dark로 토글되므로, 액센트 표면
//    위에서 항상 어두운 텍스트/보더가 유지되도록 dark:text-paper / dark:border-paper로 덮어씀.
const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-pink border-pink text-ink hover:bg-white hover:border-ink " +
    "dark:text-paper dark:hover:border-paper",
  secondary:
    "bg-paper-card border-line text-ink hover:bg-mint hover:border-mint " +
    "dark:hover:text-paper",
};

export function buttonClasses(opts: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  const { variant = "primary", size = "md", className } = opts;
  return cn(BASE, SIZES[size], VARIANTS[variant], className);
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// Native <button>. For anchor-style buttons (Hero quick links), use the
// `buttonClasses()` helper on the existing Link component to keep the
// underlying anchor semantics + Next.js client-nav for in-page hashes.
export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ variant = "primary", size = "md", className, ...rest }, ref) => (
    <button
      ref={ref}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    />
  ),
);
Button.displayName = "Button";
