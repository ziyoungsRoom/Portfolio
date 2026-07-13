type Props = {
  index: number;
  text: string;
};

// 카드에서 주요 기여 사항 한 줄. 번호(모노 톤) + 텍스트.
export function ContributionItem({ index, text }: Props) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-xs tabular-nums text-text-subtle">
        {String(index).padStart(2, "0")}
      </span>
      <p className="text-sm leading-relaxed tracking-tight">{text}</p>
    </div>
  );
}
