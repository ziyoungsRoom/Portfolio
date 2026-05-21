import { Card } from "@/components/ui/Card";

type Props = {
  week: number;
  items: string[];
  date?: string;
};

// Spec §3.5 Now + §card — 타임라인 라인은 Now 섹션의 컨테이너가 담당.
// WeekLog는 본인의 Pink10 정사각형 마커만 카드 좌측에 띄워 라인 위에 겹쳐 둠.
// Card 호버 시 scale(1.02)이 적용되어도 마커는 wrapper에 붙어 있어 안정적.
export function WeekLog({ week, items, date }: Props) {
  return (
    <div className="relative">
      {/* 닷 중심을 timeline 라인 중심(container x=8.5)에 정렬:
         WeekLog는 pl-10(40px) 안에 있으므로 -36 → outer 4, 8px dot → 중심 8. */}
      <span
        aria-hidden
        className="absolute -left-[36px] top-7 h-2 w-2 bg-pink-soft"
      />
      <Card as="article">
        <header className="mb-3">
          <p className="text-xs uppercase tracking-[0.2em] text-text-subtle">
            Week {week}
            {date ? ` · ${date}` : null}
          </p>
        </header>

        <ul className="list-disc list-outside space-y-1.5 pl-5 marker:text-pink-soft">
          {items.map((item) => (
            <li key={item} className="text-sm leading-relaxed text-text">
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
