import type { Trouble } from "@/data/projects";

type Props = {
  index: number;
  trouble: Trouble;
};

// Spec §3.4 (rev) — 카드에서 세부 본문은 제거하고 번호 + 제목만 노출.
// 데이터의 problem/solution/result/points 필드는 추후 상세 페이지/모달
// 부활 시 다시 활용 가능하도록 그대로 유지함.
export function TroubleItem({ index, trouble }: Props) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-xs tabular-nums text-text-subtle">
        {String(index).padStart(2, "0")}
      </span>
      <h4 className="text-sm font-medium tracking-tight">{trouble.title}</h4>
    </div>
  );
}
