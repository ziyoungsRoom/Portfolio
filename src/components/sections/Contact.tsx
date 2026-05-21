"use client";

import { useState } from "react";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Link } from "@/components/ui/Link";
import { FadeIn } from "@/components/ui/FadeIn";

// Owner contact info — spec §0.
const EMAIL = "jiyoung990602@gmail.com";
const PHONE_DISPLAY = "010-8216-9698";
const PHONE_TEL = "01082169698";
const GITHUB_URL = "https://github.com/ziyoungsRoom";
// data.md 오너 정보의 표기 그대로.
const GITHUB_HANDLE = "ziyoungsRoom@github.com";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const onCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Modern browsers support Clipboard API; older ones simply skip the
      // feedback while the mailto link continues to work.
    }
  };

  return (
    <Section id="contact">
      <FadeIn className="space-y-12">
        <Heading as="h2" level="h1" mintDot>
          Contact
        </Heading>

        <dl className="space-y-6">
          <ContactRow label="Email">
            <Link href={`mailto:${EMAIL}`} className="text-text">
              {EMAIL}
            </Link>
            <button
              type="button"
              onClick={onCopyEmail}
              aria-live="polite"
              className="inline-flex items-center rounded-sm border border-border bg-tint px-2 py-0.5 text-xs text-text-muted transition-colors hover:border-border-strong hover:text-text"
            >
              {copied ? "복사됨" : "복사"}
            </button>
          </ContactRow>

          <ContactRow label="GitHub">
            <Link href={GITHUB_URL} className="text-text">
              {GITHUB_HANDLE}
            </Link>
          </ContactRow>

          <ContactRow label="Phone">
            <Link href={`tel:${PHONE_TEL}`} className="text-text">
              {PHONE_DISPLAY}
            </Link>
          </ContactRow>
        </dl>
      </FadeIn>
    </Section>
  );
}

function ContactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 md:grid-cols-[120px_1fr]">
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="flex flex-wrap items-center gap-3">{children}</dd>
    </div>
  );
}
