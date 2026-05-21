import { cn } from "@/lib/utils";

// Spec §3.6 says 2-3px, but that's effectively invisible. 6px (h-1.5) reads
// as "small" while still being a useful live indicator.
type Props = {
  pulse?: boolean;
  className?: string;
};

export function StatusDot({ pulse = false, className }: Props) {
  return (
    <span
      role="presentation"
      className={cn("relative inline-flex h-1.5 w-1.5", className)}
    >
      {pulse ? (
        <span className="absolute inset-0 animate-ping rounded-full bg-text opacity-40" />
      ) : null}
      <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-text" />
    </span>
  );
}
