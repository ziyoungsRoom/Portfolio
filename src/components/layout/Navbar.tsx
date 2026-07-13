import { Container } from "./Container";
import { ThemeToggle } from "../ui/ThemeToggle";

// Spec §5.2 — 우측 링크 3개, 좌측 브랜드는 이니셜/풀네임 금지.
const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

// Sticky 헤더 — 배경은 항상 white 10% + backdrop-blur(스크롤 위치 무관).
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[rgba(255,255,255,0.75)] backdrop-blur dark:bg-[rgba(14,14,18,0.75)]">
      <Container size="wide">
        <nav className="flex h-14 items-center justify-between">
          {/* §5.2 — font-mono 살짝 monospace 톤. Hero 이름과 중복 회피. */}
          <a
            href="#hero"
            className="font-mono text-sm font-bold tracking-tight text-text no-underline hover:no-underline"
          >
            ziyoung&apos;s Room
          </a>

          <ul className="hidden items-center gap-6 text-sm md:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-text-muted no-underline transition-colors hover:text-text hover:no-underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </nav>
      </Container>
    </header>
  );
}
