export type ExperienceStatus = "ongoing" | "completed";

export type Experience = {
  company: string;
  period: string;
  role: string;
  status: ExperienceStatus;
  achievements: string[];
};

// Spec §3.5 — Sinor internship. Section 3.4 Projects (Syrub, Sinor Admin)
// were authored during this period; that connection is surfaced in the
// section copy, not duplicated here.
export const experiences: Experience[] = [
  {
    company: "시놀 (Sinor)",
    period: "2025.02.14 - 2025.03.10",
    role: "프론트엔드 인턴",
    status: "completed",
    achievements: [
      "10건 이상의 UI/UX 관련 유지보수",
      "어드민 SMS 페이지 레거시 코드 리팩토링",
      "QA 기반 에러 문서화 및 에러티켓 Google Sheet → Notion 이관",
    ],
  },
];
