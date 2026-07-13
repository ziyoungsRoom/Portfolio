import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

// Spec §3.3 — 자기완결형 카드 5개를 2-col grid에 배치. items-start로 두어
// 카드 높이 불균등(기여 항목 4~5건)을 강제 정렬하지 않고 자연 흐름에 맡긴다.
// 모바일에서는 1-col 자동 스택.
export function Projects() {
  return (
    <Section id="projects" containerSize="wide">
      <FadeIn className="space-y-12">
        <div className="space-y-3">
          <Heading as="h2" level="h1" mintDot>
            Projects
          </Heading>
          <p className="max-w-xl text-sm leading-relaxed text-text-muted md:text-base">
            주요 기여 사항 중심으로 정리한 케이스 스터디.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
