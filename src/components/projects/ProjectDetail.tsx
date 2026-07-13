import type { DetailBlock, Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/components/ui/Link";
import { cn } from "@/lib/utils";

type Props = {
  project: Project;
};

// 블로그 형태 상세 페이지 본문. 페이지 배경(paper + dot)은 유지하고, 텍스트
// 영역만 흰색(bg-paper-card) 카드로 감싸 읽기 영역을 분리한다.
function Block({ block }: { block: DetailBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="text-sm leading-relaxed text-text md:text-base">
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul className="list-disc list-outside space-y-2 pl-5 text-sm leading-relaxed marker:text-pink-soft md:text-base">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "labeled":
      return (
        <div className="space-y-3">
          <span className="inline-flex rounded-full bg-paper-soft px-3 py-1 text-xs font-medium text-text-muted">
            {block.label}
          </span>
          <ul className="list-disc list-outside space-y-2 pl-5 text-sm leading-relaxed marker:text-pink-soft md:text-base">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      );
    case "image":
      return (
        <figure className="space-y-2">
          {/* 기기 목업 등 투명 배경 대응 — 테두리 없이 중앙 정렬. */}
          {/* width: half → md 이상에서 50%, 기본 → 최대 3xl. 모바일은 full. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt}
            className={cn(
              "mx-auto h-auto w-full rounded-xl",
              block.width === "half" ? "md:max-w-[50%]" : "md:max-w-3xl",
            )}
          />
          {block.caption ? (
            <figcaption className="text-center text-xs text-text-subtle">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
  }
}

export function ProjectDetail({ project }: Props) {
  const links = project.links;
  const hasLinks = !!(links?.github || links?.deploy);
  const sections = project.detail ?? [];

  return (
    // 상단 Navbar와의 간격 약 5%(pt-[5vh]), 좌우 마진 약 5%(px-[5%]).
    <article className="w-full px-[5%] pb-24 pt-[5vh]">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1 text-xs text-text-muted no-underline transition-colors hover:text-text"
      >
        ← Projects
      </Link>

      {/* 단일 카드 — 헤더 + 본문을 하나로 묶고 콘텐츠만큼 높이가 늘어난다. */}
      <div className="mt-6 space-y-10 rounded-2xl border-2 border-pink-soft bg-paper-card p-6 md:p-10">
        <header className="space-y-5">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {project.title}
            </h1>
            <p className="text-sm leading-relaxed text-text-muted md:text-base">
              {project.subtitle}
            </p>
          </div>

          {/* Role — 라벨 + 값 가로 정렬. subtitle 아래, period 위에 노출. */}
          {project.role ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-paper-soft px-3 py-1 text-xs font-medium text-text-muted">
                Role
              </span>
              <p className="text-sm text-text md:text-base">{project.role}</p>
            </div>
          ) : null}

          {/* Area — 담당 영역. Role과 동일한 가로 정렬. */}
          {project.area ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-paper-soft px-3 py-1 text-xs font-medium text-text-muted">
                Area
              </span>
              <p className="text-sm text-text md:text-base">{project.area}</p>
            </div>
          ) : null}

          <div className="text-xs text-text-muted">{project.period}</div>

          <ul className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li key={tech}>
                <Badge variant="muted">{tech}</Badge>
              </li>
            ))}
          </ul>

          {hasLinks ? (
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
          ) : null}
        </header>

        <hr className="border-line" />

        {/* 본문 섹션을 순서대로 렌더 */}
        {sections.map((section, i) => {
          const heading = section.heading ? (
            <h2 className="text-lg font-semibold tracking-tight md:text-xl">
              {section.heading}
            </h2>
          ) : null;

          // split: 이미지 블록은 오른쪽 50% 컬럼, 나머지는 왼쪽 컬럼에 배치.
          if (section.layout === "split") {
            const images = section.blocks.filter((b) => b.kind === "image");
            const rest = section.blocks.filter((b) => b.kind !== "image");
            return (
              <section key={section.heading ?? i} className="space-y-4">
                {heading}
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
                  <div className="space-y-4 md:flex-1">
                    {rest.map((block, j) => (
                      <Block key={j} block={block} />
                    ))}
                  </div>
                  <div className="space-y-4 md:w-1/2 md:shrink-0">
                    {images.map((block, j) => (
                      <Block key={j} block={block} />
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          return (
            <section key={section.heading ?? i} className="space-y-4">
              {heading}
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </section>
          );
        })}
      </div>
    </article>
  );
}
