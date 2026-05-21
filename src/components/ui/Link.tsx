import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  external?: boolean;
  children: ReactNode;
};

// Spec §9: external links must carry rel="noopener noreferrer" + target.
// We auto-detect http(s) and route mailto/tel through the same anchor
// without opening a new tab (those use the system handler).
export function Link({
  href,
  external,
  className,
  children,
  target,
  rel,
  ...rest
}: Props) {
  const isHttp = /^https?:\/\//i.test(href);
  const isMailOrTel = /^(mailto:|tel:)/i.test(href);
  const treatAsExternal = external ?? (isHttp || isMailOrTel);

  if (treatAsExternal) {
    return (
      <a
        href={href}
        target={target ?? (isHttp ? "_blank" : undefined)}
        rel={rel ?? (isHttp ? "noopener noreferrer" : undefined)}
        className={cn(className)}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={cn(className)} {...rest}>
      {children}
    </NextLink>
  );
}
