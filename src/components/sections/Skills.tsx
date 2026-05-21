import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";
import { skills } from "@/data/skills";

// Spec §3.3 — 숙련도 게이지/별점 금지. 카테고리 라벨 + Badge chips only.
export function Skills() {
  return (
    <Section id="skills">
      <FadeIn className="space-y-12">
        <Heading as="h2" level="h1" mintDot>
          Skills
        </Heading>

        <dl className="space-y-6">
          {skills.map((category) => (
            <div
              key={category.label}
              className="grid gap-3 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <dt className="text-sm font-medium text-text-muted">
                {category.label}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </FadeIn>
    </Section>
  );
}
