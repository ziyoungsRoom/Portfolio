"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Link } from "@/components/ui/Link";
import {
  buttonClasses,
  type ButtonVariant,
} from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// GitHub만 primary, Projects/Email은 secondary.
const ACTIONS: ReadonlyArray<{
  href: string;
  label: string;
  variant: ButtonVariant;
}> = [
  { href: "#projects", label: "Projects", variant: "secondary" },
  {
    href: "mailto:jiyoung990602@gmail.com",
    label: "Email",
    variant: "secondary",
  },
  {
    href: "https://github.com/ziyoungsRoom",
    label: "GitHub",
    variant: "primary",
  },
];

// Spec §Hero Stat Card 데이터. value는 두 줄 이내, 단어 단위로 줄바꿈.
// "12+ Projects" 같은 과장 대신 시작 시점을 노출.
const STATS: ReadonlyArray<{ n: string; label: string; value: string[] }> = [
  { n: "01", label: "Role", value: ["Frontend", "Developer"] },
  { n: "02", label: "Based in", value: ["Seoul,", "Korea"] },
  { n: "03", label: "Shipped", value: ["Since", "2025"] },
  { n: "04", label: "Stack", value: ["React", "Next.js", "TS"] },
];

export function Hero() {
  const reduce = useReducedMotion();

  const fadeUp: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: "easeOut" },
    },
  };

  const stagger: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12 },
    },
  };

  return (
    <section
      id="hero"
      className="snap-start scroll-mt-16 border-b border-line"
    >
      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger}
        className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-14 lg:grid-cols-[1.4fr_1fr] lg:gap-14 lg:px-20 lg:py-20"
      >
        {/* LEFT — Identity */}
        <motion.div variants={fadeUp}>
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-2 font-mono uppercase tracking-caps text-meta text-muted">
            <span className="text-ink">★</span>
            <span>Portfolio · Index 001</span>
          </div>

          {/* Name — 두 줄, clamp(56,8vw,104), tight tracking */}
          <h1 className="font-display uppercase leading-[0.92] tracking-tight text-ink text-[clamp(56px,8vw,104px)]">
            BANG
            <br />
            JIYOUNG
          </h1>

          {/* Tagline + mint 도트 */}
          <p className="mt-7 mb-9 max-w-[480px] font-sans text-[22px] font-medium leading-snug text-ink">
            서비스에 몰입하는 개발자
            <span
              aria-hidden
              className="ml-2 mt-[0.45em] inline-block h-[0.4em] w-[0.4em] rounded-full bg-mint align-top"
            />
          </p>

          {/* Actions: Primary 1 + Secondary 2 */}
          <div className="flex flex-wrap gap-3">
            {ACTIONS.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className={buttonClasses({ variant: action.variant })}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Stats Index 2×2 */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3.5">
          {STATS.map((stat) => (
            <StatCard key={stat.n} {...stat} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function StatCard({
  n,
  label,
  value,
}: {
  n: string;
  label: string;
  value: string[];
}) {
  return (
    <article
      className={cn(
        // Spec §Hero Stat Card. Card 컴포넌트와 사이즈/라운드가 달라 인라인.
        // bg-paper-card는 dark-mode 호환 (spec의 bg-white 대체).
        "flex min-h-[140px] flex-col justify-between rounded-[20px] border-2 border-pink-soft bg-paper-card p-5",
        "transition-all duration-200 ease-out hover:scale-[1.02] hover:border-pink",
        "lg:min-h-[168px] lg:p-[22px]",
      )}
    >
      <div className="flex items-center gap-1.5 font-mono uppercase tracking-caps text-[11px] text-muted">
        <span className="text-pink">{n}</span>
        <span>· {label}</span>
      </div>
      <div className="font-display uppercase leading-[1.05] tracking-tight text-ink text-[18px] lg:text-[24px]">
        {value.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </div>
    </article>
  );
}
