export type ExperienceStatus = "ongoing" | "completed";

// 성과 항목은 단일 문자열이거나, 대표 작업(label) + 세부 항목(details) 그룹.
export type Achievement = string | { label: string; details: string[] };

export type Experience = {
  company: string;
  period: string;
  role: string;
  status: ExperienceStatus;
  summary?: string; // 소속/플랫폼 한 줄 설명 (옵션)
  achievements: Achievement[];
};

// 표시 순서: Orinu(진행 중) → 시놀(완료).
export const experiences: Experience[] = [
  {
    company: "(주) 오리누",
    period: "2026.05.18 - 진행 중",
    role: "인턴",
    status: "ongoing",
    summary:
      "자체 BLM API를 기반으로 한 AI 기반 점자 정보접근성 플랫폼 orinu.ai 운영",
    achievements: [
      {
        label:
          "Orinu 백서 페이지 TTS 기능 및 점자 BRF 파일 생성 파이프라인 구현",
        details: [
          "Google Cloud TTS API를 활용한 다국어 음성 생성 자동화 파이프라인 구축 및 클라우드 외부화",
          "사내 BLM API를 연동한 CLI 기반 점역·역점역 자동화 파이프라인 구축 및 정확도 검증을 위한 원문-역점역 결과 비교 기능 구현",
          "i18n 다국어 기능 구조화 및 백서 전문 EN / JA 번역 검수 진행",
        ],
      },
      {
        label: "Voluntrip 서비스 페이지 및 Admin 페이지 구현",
        details: [
          "Google Analytics 데이터 조회 및 연동 로직을 구현하고, Recharts 기반 차트로 시각화",
          "인사이트 글 작성을 위한 Markdown 기반 텍스트 에디터 로직 구현",
          "Scroll Pin 방식을 활용하여 스크롤 진행에 따라 콘텐츠가 전환되는 인터랙티브 UI 구현",
        ],
      },
    ],
  },
  {
    company: "(주) 시놀",
    period: "2025.02.14 - 2025.03.10",
    role: "인턴",
    status: "completed",
    summary:
      "시니어 대상 모임 어플리케이션 시놀과 데이팅 어플리케이션 시럽 운영",
    achievements: [
      {
        label:
          "React Native 기반의 시럽 앱 업데이트 전 기능 추가 및 UI/UX 유지·보수 작업",
        details: [
          "AsyncStorage / moment.js를 활용하여, 앱 최초 실행 시 노출되는 공지사항 상단 바 생성",
          "배너 터치 시 안내 토스트가 중첩 노출되는 문제를 해결하기 위해, 토스트 표시 시간 동안 반복 터치 이벤트를 차단하는 쓰로틀링 기반 Custom Hook 구현",
          "Platform 모듈을 통해 iOS, Android 모두를 고려하여 10건 이상의 UI/UX 관련 에러티켓 수정",
        ],
      },
      {
        label: "어드민 사이트 SMS 전송 페이지 레거시 코드 기능 개선 및 리팩토링",
        details: [
          "REST API 호출을 통한 유저 전체선택 기능 추가",
          "필터 옵션별로 분리되어 있던 onChange를 하나의 동적 핸들러로 통합 및 필터링 옵션을 상수화하여 유지보수성이 높은 구조로 개선",
        ],
      },
    ],
  },
];
