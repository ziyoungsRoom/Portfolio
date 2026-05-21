export type WeeklyLog = {
  week: number;
  items: string[];
  // 주차 시작일이 정해지면 채우기 (예: '2026.05.06')
  date?: string;
};

export type CurrentRole = {
  company: string;
  startDate: string; // 'YYYY.MM'
  endDate?: string; // 종료 시점이 정해지면 채우기
  ongoing: boolean;
  weeks: WeeklyLog[];
};

// Spec §3.6 / §7 — Orinu 인턴십 주간 로그. 새로운 주차는 `weeks` 배열에
// 객체만 추가하면 자동으로 렌더링됨 (Phase 4 Now.tsx).
export const now: CurrentRole = {
  company: "Orinu",
  startDate: "2026.05",
  ongoing: true,
  weeks: [
    {
      week: 1,
      items: [
        "GitHub setting",
        "DBeaver 연결",
        "Docker setting",
        "WSL installation",
      ],
    },
  ],
};
