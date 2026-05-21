import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

// Spec §3.4 (rev) — 2-col grid에 자기완결형 카드 3개. items-start로 두어
// 카드 높이 불균등 (Zipkok 5건, Syrub 3건, Sinor Admin 2건)을 강제 정렬하지
// 않음. 모바일에서는 1-col 자동 스택.
export function Projects() {
  return (
    <Section id="projects" containerSize="wide">
      <FadeIn className="space-y-12">
        <div className="space-y-3">
          <Heading as="h2" level="h1" mintDot>
            Projects
          </Heading>
          <p className="max-w-xl text-sm leading-relaxed text-text-muted md:text-base">
            트러블슈팅 중심으로 정리한 케이스 스터디.
          </p>
        </div>

        {/* Zipkok은 좌측 컬럼 단독. Syrub + Sinor Admin은 우측 컬럼에 자체
           flex 스택으로 묶어 grid row 높이(=Zipkok 길이)에 영향받지 않고
           내부 gap-6을 유지한다. 모바일에서는 1-col로 자동 스택, 모든 카드
           간격이 동일한 24px. */}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          <ProjectCard project={projects[0]} />
          <div className="space-y-6">
            {projects.slice(1).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
