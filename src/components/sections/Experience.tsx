import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Link } from "@/components/ui/Link";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { StatusDot } from "@/components/ui/StatusDot";
import { experiences } from "@/data/experience";

// Spec §3.5 — Orinu(진행 중) + 시놀(완료). 성과는 단일 문자열 또는
// 대표 작업 + 세부 항목 그룹을 모두 지원.
export function Experience() {
  return (
    <Section id="experience">
      <FadeIn className="space-y-12">
        <Heading as="h2" level="h1" mintDot>
          Experience
        </Heading>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <Card key={exp.company} as="article" className="md:p-8">
              <header className="mb-6 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <h3 className="text-xl font-medium tracking-tight">
                  {exp.company}
                </h3>
                <p className="flex items-center gap-2 text-sm text-text-subtle">
                  <span>{exp.period}</span>
                  {exp.status === "ongoing" ? (
                    <span className="inline-flex items-center gap-1.5 text-text-muted">
                      <StatusDot pulse />
                      진행 중
                    </span>
                  ) : null}
                </p>
              </header>

              <p className="mb-2 text-sm text-text-muted">{exp.role}</p>
              {exp.summary ? (
                <p className="mb-6 text-sm leading-relaxed text-text-muted">
                  {exp.summary}
                </p>
              ) : (
                <div className="mb-6" />
              )}

              {/* Spec §card 카드 내부 목록: PINK10 marker on native list. */}
              <ul className="list-disc list-outside space-y-3 pl-5 marker:text-pink-soft">
                {exp.achievements.map((item) =>
                  typeof item === "string" ? (
                    <li key={item} className="text-sm leading-relaxed">
                      {item}
                    </li>
                  ) : (
                    <li key={item.label} className="text-sm leading-relaxed">
                      {item.label}
                      <ul className="mt-2 list-disc list-outside space-y-1.5 pl-5 marker:text-pink-soft/60">
                        {item.details.map((d) => (
                          <li key={d} className="text-sm leading-relaxed text-text-muted">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ),
                )}
              </ul>
            </Card>
          ))}
        </div>

        <p className="text-sm text-text-muted">
          이 기간의 결과물이{" "}
          <Link href="#projects" className="text-text">
            Projects
          </Link>
          의 Syrub과 Synol Admin입니다.
        </p>
      </FadeIn>
    </Section>
  );
}
