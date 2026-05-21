import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { StatusDot } from "@/components/ui/StatusDot";
import { FadeIn } from "@/components/ui/FadeIn";
import { WeekLog } from "@/components/now/WeekLog";
import { now } from "@/data/now";

// Spec §3.6 — chronological order (Week 1 위, 최신 아래) preserved from data file.
export function Now() {
  return (
    <Section id="now">
      <FadeIn className="space-y-12">
        <header className="space-y-4">
          <Heading as="h2" level="h1" mintDot>
            {now.company}
          </Heading>
          <div className="flex items-center gap-3 text-sm text-text-muted">
            <span>
              {now.startDate}
              {now.endDate ? ` - ${now.endDate}` : " ~"}
            </span>
            {now.ongoing ? (
              <span className="inline-flex items-center gap-2">
                <StatusDot pulse />
                <span>진행 중</span>
              </span>
            ) : null}
          </div>
        </header>

        {/* Timeline: vertical line + Pink10 square markers on each WeekLog. */}
        <div className="relative space-y-8 pl-10">
          <span
            aria-hidden
            className="absolute bottom-3 left-2 top-3 w-px bg-line"
          />
          {now.weeks.map((week) => (
            <WeekLog
              key={week.week}
              week={week.week}
              items={week.items}
              date={week.date}
            />
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
