// data.md 기준 단순화: status / role / responsibility / trouble 세부 본문 모두 제거.
export type Trouble = {
  title: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  techStack: string[];
  troubles: Trouble[];
  links?: {
    deploy?: string;
    github?: string;
  };
};

// 표시 순서 고정: Zipkok → Syrub → Sinor Admin.
export const projects: Project[] = [
  {
    slug: "zipkok",
    title: "Zipkok",
    subtitle: "집에서도 취미를 공유할 수 있는 비대면 모임 플랫폼",
    period: "2025.09.28 - 2025.12.24.",
    techStack: [
      "TypeScript",
      "Next.js",
      "Tanstack Query",
      "React Hook Form",
      "zod",
      "Tailwind CSS",
      "Jest",
    ],
    // links: deploy/github URL은 오너 확인 대기 — 받는 즉시 추가.
    troubles: [
      { title: "토큰 재발급 큐 구현" },
      { title: "Middleware 선처리로 불필요한 로딩 UI 제거" },
      { title: "Cookie SameSite Cross-site 이슈 해결" },
      { title: "에러 핸들링 CustomHook 설계" },
      { title: "Jest 자동화 테스트로 검증 시간 단축" },
    ],
  },
  {
    slug: "syrub",
    title: "Syrub",
    subtitle: "시니어 대상 데이팅 매칭 및 채팅 어플리케이션",
    period: "2025.02.28 - 2025.03.09",
    techStack: ["JavaScript", "React Native", "Redux"],
    troubles: [
      { title: "AsyncStorage 기반 공지사항 상단 바" },
      { title: "토스트 중복 노출 방지 Custom Hook" },
      { title: "iOS Keyboard input 가려짐 해결" },
    ],
  },
  {
    slug: "sinor-admin",
    title: "Sinor Admin",
    subtitle: "시놀 어플리케이션 회원·차트 관리를 위한 사내 어드민 사이트",
    period: "2025.02.15 - 2025.02.22",
    techStack: ["JavaScript", "React", "Redux", "Styled Components"],
    troubles: [
      { title: "동적 핸들러 통합 리팩토링" },
      { title: "테이블 페이지네이션 UX 개선" },
    ],
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
