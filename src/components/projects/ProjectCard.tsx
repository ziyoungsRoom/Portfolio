import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Link } from "@/components/ui/Link";
import { ContributionItem } from "./ContributionItem";

type Props = {
  project: Project;
};

// data.md 기반 — 주요 기여 사항(contributions) 중심 자기완결형 카드.
// hover scale + border-pink. 기술 스택은 5개 미리보기 + 잔량 badge.
// detail이 있으면 카드 전체가 /projects/{slug} 상세 페이지로 라우팅된다.
const STACK_PREVIEW = 5;

export function ProjectCard({ project }: Props) {
  const preview = project.techStack.slice(0, STACK_PREVIEW);
  const overflow = project.techStack.length - preview.length;
  const links = project.links;
  const hasDetail = !!project.detail?.length;
  // 카드 전체가 링크일 때 내부 앵커(중첩 <a>)를 피하려고 링크 블록은 숨긴다.
  // 해당 링크는 상세 페이지 헤더에서 노출된다.
  const hasLinks = !hasDetail && !!(links?.github || links?.deploy);

  const card = (
    <Card as="article" className="md:p-8">
      <div className="space-y-6">
        <header className="space-y-2">
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-text-muted">
            {project.subtitle}
          </p>
        </header>

        <div className="text-xs text-text-muted">{project.period}</div>

        <ul className="flex flex-wrap gap-2">
          {preview.map((tech) => (
            <li key={tech}>
              <Badge variant="muted">{tech}</Badge>
            </li>
          ))}
          {overflow > 0 ? (
            <li>
              <Badge variant="muted">+{overflow}</Badge>
            </li>
          ) : null}
        </ul>

        <hr className="border-line" />

        <section className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-text-subtle">
            주요 기여
          </h4>
          <ol className="space-y-4">
            {project.contributions.map((text, i) => (
              <li key={text}>
                <ContributionItem index={i + 1} text={text} />
              </li>
            ))}
          </ol>
        </section>

        {hasDetail ? (
          <>
            <hr className="border-line" />
            <div className="flex items-center gap-1 text-xs font-medium text-text">
              자세히 보기 <span aria-hidden>→</span>
            </div>
          </>
        ) : null}

        {hasLinks ? (
          <>
            <hr className="border-line" />
            <div className="flex flex-wrap gap-4 text-xs">
              {links?.github ? (
                <Link href={links.github} className="text-text">
                  GitHub ↗
                </Link>
              ) : null}
              {links?.deploy ? (
                <Link href={links.deploy} className="text-text">
                  배포 ↗
                </Link>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </Card>
  );

  if (hasDetail) {
    return (
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} 상세 보기`}
        className="block rounded-2xl text-text no-underline hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-deep focus-visible:outline-offset-[3px]"
      >
        {card}
      </Link>
    );
  }

  return card;
}
