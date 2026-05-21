import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Link } from "@/components/ui/Link";
import { TroubleItem } from "./TroubleItem";

type Props = {
  project: Project;
};

// data.md 기반 — status/role/responsibility/trouble 본문은 데이터에서 제거됨.
// 자기완결형 카드, hover scale + border-pink. 기술 스택은 5개 미리보기 + 잔량 badge.
const STACK_PREVIEW = 5;

export function ProjectCard({ project }: Props) {
  const preview = project.techStack.slice(0, STACK_PREVIEW);
  const overflow = project.techStack.length - preview.length;
  const links = project.links;
  const hasLinks = !!(links?.github || links?.deploy);

  return (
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
            트러블슈팅
          </h4>
          <ol className="space-y-4">
            {project.troubles.map((trouble, i) => (
              <li key={trouble.title}>
                <TroubleItem index={i + 1} trouble={trouble} />
              </li>
            ))}
          </ol>
        </section>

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
}
