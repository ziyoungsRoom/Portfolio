import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Link } from "@/components/ui/Link";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { experiences } from "@/data/experience";

// Spec §3.5 — 시놀 인턴, 정량적 성과. Projects 섹션과 자연스러운 연결 텍스트.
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
                <p className="text-sm text-text-subtle">{exp.period}</p>
              </header>

              <p className="mb-6 text-sm text-text-muted">{exp.role}</p>

              {/* Spec §card 카드 내부 목록: PINK10 marker on native list. */}
              <ul className="list-disc list-outside space-y-2 pl-5 marker:text-pink-soft">
                {exp.achievements.map((item) => (
                  <li key={item} className="text-sm leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <p className="text-sm text-text-muted">
          이 기간의 결과물이{" "}
          <Link href="#projects" className="text-text">
            Projects
          </Link>
          의 Syrub과 Sinor Admin입니다.
        </p>
      </FadeIn>
    </Section>
  );
}
