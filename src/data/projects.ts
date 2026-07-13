// data.md 기준: 각 프로젝트는 "주요 기여 사항"(contributions) bullet 목록으로 노출.
// 기존 트러블슈팅(problem/solution/result) 모델은 제거하고 기여 항목 문자열 배열로 단순화.

// 상세 페이지(블로그 형태) 콘텐츠 블록. 순서대로 렌더된다.
// labeled: 문제/기존 접근/해결/회고처럼 pill 라벨 + 항목 목록 한 묶음.
export type DetailBlock =
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "labeled"; label: string; items: string[] }
  | {
      kind: "image";
      src: string;
      alt: string;
      caption?: string;
      width?: "half" | "full"; // 상세 페이지 이미지 폭 (기본 full). half = 50%.
    };

export type DetailSection = {
  heading?: string;
  blocks: DetailBlock[];
  // "split": 텍스트/목록은 왼쪽, 이미지 블록은 오른쪽 50% 컬럼에 배치 (md+).
  layout?: "split";
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  role?: string; // 상세 페이지 헤더에 노출 (예: "Frontend Developer · QA 테스터")
  area?: string; // 상세 페이지 헤더의 담당 영역 (예: "로그인·회원가입 기능 구현")
  techStack: string[];
  contributions: string[];
  links?: {
    deploy?: string;
    github?: string;
  };
  // 존재하면 카드가 /projects/{slug} 상세 페이지로 라우팅된다.
  detail?: DetailSection[];
};

// 표시 순서 고정: Orinu Whitepaper → Voluntrip → Zipkok → Syrub → Synol Admin.
export const projects: Project[] = [
  {
    slug: "orinu-whitepaper",
    title: "Orinu Whitepaper",
    subtitle: "AI 점자 정보접근성 플랫폼 다국어 백서",
    period: "2026.05.18. – 진행 중",
    role: "Frontend Developer · Intern",
    techStack: ["Astro", "TypeScript", "Google Cloud", "MDX"],
    contributions: [
      "Orinu 백서 페이지 단독 개발",
      "Google Cloud TTS API 기반 다국어 음성 생성 및 클라우드 외부화 파이프라인 구축",
      "사내 BLM API 기반 CLI 점역·역점역 자동화 및 BRF 파일 생성 파이프라인 구축",
      "i18n 기반 다국어 콘텐츠 구조 설계 및 영문·일문 번역 검수",
    ],
    // 트러블슈팅은 아직 없어 보류. 확보 시 섹션 추가.
    detail: [
      {
        heading: "프로젝트 소개",
        blocks: [
          {
            kind: "text",
            text: "자체 개발 BLM(Braille Language Model) API 기반 AI 점자 정보접근성 플랫폼 orinu.ai의 공식 백서 웹사이트입니다.",
          },
          {
            kind: "text",
            text: "Astro·Starlight 기반으로 다국어 백서 페이지를 구축하고, 시각장애인을 포함한 다양한 사용자가 콘텐츠에 원활하게 접근할 수 있도록 음성 및 점자 파일을 제공하는 정보 접근성 기능을 구현했습니다.",
          },
        ],
      },
      {
        heading: "프로젝트 목적",
        blocks: [
          {
            kind: "text",
            text: "백서 콘텐츠를 웹 문서뿐만 아니라 음성 및 점자 파일로 제공하여 정보 접근성을 확대하고, 문서 변경 시 다국어 음성·점자 파일을 효율적으로 생성하고 관리할 수 있는 자동화 환경을 구축하는 것을 목표로 진행했습니다.",
          },
          {
            kind: "text",
            text: "또한 다국어 콘텐츠 구조를 체계화하여 언어 확장 및 콘텐츠 유지보수 과정의 효율성을 높이고자 했습니다.",
          },
        ],
      },
      {
        heading: "담당 업무",
        blocks: [
          {
            kind: "list",
            items: [
              "Astro·Starlight 기반 반응형 백서 페이지 기획 및 프론트엔드 구현",
              "Google Cloud TTS API 기반 다국어 음성 생성 자동화 파이프라인 구축",
              "생성된 음성 파일의 Google Cloud Storage 외부화 및 웹 페이지 연동",
              "사내 BLM API 기반 점역·역점역 및 BRF 파일 생성 파이프라인 구축",
              "원문–역점역 결과 비교 기능 구현을 통한 점역 정확도 검증",
              "i18n 다국어 콘텐츠 및 라우팅 구조 설계",
              "백서 전문 영문·일문 번역 검수 및 다국어 콘텐츠 품질 개선",
            ],
          },
        ],
      },
      {
        heading: "기술적 구현 사항",
        blocks: [
          {
            kind: "list",
            items: [
              "MDX 콘텐츠 추출부터 텍스트 전처리·청킹·다국어 음성 생성·저장·페이지 연결까지 이어지는 Google Cloud TTS 기반 자동화 파이프라인 구현.",
              "콘텐츠 해시 기반 변경 감지를 적용하여 수정된 문서의 음성 파일만 선별적으로 재생성하고, 불필요한 API 호출 및 반복 작업 최소화.",
              "생성된 음성 파일을 Google Cloud Storage로 외부화하여 정적 웹 프로젝트의 저장소 용량과 배포 리소스 부담 개선.",
              "사내 BLM API를 연동하여 백서 콘텐츠의 점역·역점역 및 BRF 파일 생성을 자동화하는 CLI 기반 파이프라인 구축.",
              "원문과 역점역 결과를 자동 비교할 수 있는 검증 기능을 구현하여 점역 결과의 정확도 확인 및 오류 추적 과정 효율화.",
              "언어별 BLM API 엔드포인트를 공통 Provider 구조로 통합하여 중복 구현을 줄이고 신규 언어 추가 및 유지보수가 용이하도록 개선.",
              "Astro·Starlight의 locale 구조를 기반으로 한국어·영어·일본어 콘텐츠의 라우팅 및 다국어 구조를 설계하고, 백서 전문 번역 검수 진행.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "voluntrip",
    title: "Voluntrip",
    subtitle: "봉사와 여행을 연결하는 글로벌 서비스 플랫폼",
    period: "2026.05.18. – 진행 중",
    role: "Frontend Developer · Intern",
    techStack: ["Next.js", "TypeScript", "Recharts", "Markdown"],
    contributions: [
      "Voluntrip 서비스 페이지 및 Admin 페이지 공동 개발",
      "Google Analytics 연동을 고려한 Recharts 기반 데이터 시각화 UI 구현",
      "인사이트 콘텐츠 작성을 위한 Markdown 기반 에디터 구현",
      "Scroll Pin 기반 콘텐츠 전환 인터랙션 및 반응형 UI 구현",
    ],
    // 트러블슈팅은 아직 없어 보류. 확보 시 섹션 추가.
    detail: [
      {
        heading: "프로젝트 소개",
        blocks: [
          {
            kind: "text",
            text: "봉사활동과 여행을 연결하여 새로운 경험을 제공하는 글로벌 서비스 플랫폼입니다.",
          },
          {
            kind: "text",
            text: "서비스 페이지와 Admin 페이지의 프론트엔드 개발에 참여했으며, 데이터 시각화와 콘텐츠 관리 기능 및 사용자 경험을 강화하는 인터랙티브 UI를 구현했습니다.",
          },
        ],
      },
      {
        heading: "프로젝트 목적",
        blocks: [
          {
            kind: "text",
            text: "서비스의 주요 콘텐츠와 활동 정보를 효과적으로 전달하고, 운영자가 사용자 데이터를 직관적으로 확인하며 인사이트 콘텐츠를 편리하게 작성·관리할 수 있는 환경을 구축하는 것을 목표로 진행했습니다.",
          },
        ],
      },
      {
        heading: "담당 업무",
        blocks: [
          {
            kind: "list",
            items: [
              "Voluntrip 서비스 페이지 및 Admin 페이지 UI 구현",
              "Google Analytics 데이터 조회 및 연동 로직 구현",
              "Recharts 기반 서비스 데이터 시각화",
              "인사이트 콘텐츠 작성을 위한 Markdown 기반 텍스트 에디터 구현",
              "Scroll Pin 기반 인터랙티브 콘텐츠 UI 구현",
            ],
          },
        ],
      },
      {
        heading: "기술적 구현 사항",
        blocks: [
          {
            kind: "list",
            items: [
              "Google Analytics 데이터를 조회·가공하고 Recharts 기반 차트로 시각화하여 서비스 운영 데이터를 직관적으로 확인할 수 있는 Admin 대시보드 구현.",
              "Markdown 문법을 활용해 인사이트 콘텐츠를 작성하고 미리 확인할 수 있는 텍스트 에디터 로직 구현.",
              "Scroll Pin 방식을 적용하여 특정 영역을 화면에 고정하고, 스크롤 진행에 따라 콘텐츠가 순차적으로 전환되는 인터랙티브 UI 구현.",
              "서비스 및 Admin 페이지의 공통 UI를 구현하고, 다양한 화면 환경을 고려한 반응형 레이아웃 적용.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "zipkok",
    title: "Zipkok",
    subtitle: "장소의 제약 없이 집에서 취미를 배우고 공유할 수 있는 비대면 모임 플랫폼",
    period: "2025.09.28 – 진행 중",
    role: "Frontend Developer",
    area: "로그인·회원가입 기능 구현",
    techStack: [
      "TypeScript",
      "Next.js",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "Jest",
    ],
    contributions: [
      "로그인·회원가입 UI 및 JWT 기반 인증·인가 기능 구현",
      "토큰 만료 시 재발급 후 실패한 API 요청을 순차적으로 재요청하는 요청 큐 구현",
      "Next.js Middleware 기반 인증 상태 검증 및 리다이렉트 처리",
      "선언적 에러 처리를 위한 Custom Hook 및 에러 코드별 UI 처리 구조 설계",
      "Jest 기반 인증 영역 테스트 자동화 및 평균 테스트 커버리지 92% 달성",
    ],
    detail: [
      {
        // 프로젝트 소개 위 대표 목업 블록 (제목 없이 이미지만).
        blocks: [
          {
            kind: "image",
            src: "/zipkok/mock-up.png",
            alt: "집콕 웹·모바일 화면 목업 — 온라인 모임 리스트와 로그인 화면",
            width: "half",
          },
        ],
      },
      {
        heading: "프로젝트 소개",
        blocks: [
          {
            kind: "text",
            text: "온라인 모임에 대한 수요가 증가한다는 점을 고려하여, 집에서도 취미를 공유할 수 있도록 사용자가 모임을 생성하고 참여할 수 있는 비대면 모임 플랫폼을 구현했습니다.",
          },
        ],
      },
      {
        heading: "프로젝트 목적",
        blocks: [
          {
            kind: "text",
            text: "회원가입 과정에서 많은 정보를 한 번에 입력해야 하는 구조는 사용자 피로도 증가와 이탈로 이어질 수 있다고 생각했습니다. 이를 개선하기 위해 퍼널 패턴 UI로 구성하여 단계별 입력 흐름을 설계하는 것을 목표로 했습니다.",
          },
        ],
      },
      {
        heading: "주요 구현 사항",
        blocks: [
          {
            kind: "list",
            items: [
              "많은 정보를 입력해야 하는 회원가입 과정의 UX 향상을 위해 퍼널 패턴 UI 및 progress bar 구현",
              "단계별로 달라지는 UI에 유연하게 대응하기 위해 합성 컴포넌트 패턴을 적용한 UI 구조 설계",
              "퍼널 구조에서 발생하는 입력 상태 관리의 복잡도를 줄이고 불필요한 렌더링을 방지하기 위해 React Hook Form을 활용하여 폼 상태 관리 구조 개선",
              "Zod를 통해 유효성 검사 로직을 스키마로 분리하고 검증 로직의 재사용이 가능하도록 구조 설계",
              "웹과 모바일을 모두 대응하여 동일한 사용 경험을 제공하기 위해 반응형 UI 구현",
            ],
          },
        ],
      },
      {
        heading: "성과 및 배운점",
        blocks: [
          {
            kind: "list",
            items: [
              "사내 업무 수행 및 유지보수 관점에서 개선 포인트를 고민하고 직접 적용해보며, 운영 효율성과 유지보수성을 함께 고려하는 시각을 기를 수 있었습니다.",
              "기능 개선을 통해 사내 직원의 반복 작업으로 인한 불편을 해소하고 업무 효율 향상에 기여했습니다.",
            ],
          },
        ],
      },
      {
        heading: "1. 퍼널 단계별 레이아웃 차이로 인한 재사용 구조 개선",
        blocks: [
          {
            kind: "image",
            src: "/zipkok/trouble-shooting1.png",
            alt: "회원가입 퍼널 단계별 화면 — 이메일 인증(25%), 인증 코드(50%), 비밀번호(75%), 정보 입력(99%)",
          },
          {
            kind: "labeled",
            label: "문제",
            items: [
              "퍼널 단계마다 레이아웃과 버튼 영역이 조금씩 달라 단일 컴포넌트에서 조건문으로 처리할 경우 코드가 복잡해지고 가독성과 유지보수성이 저하되는 문제",
            ],
          },
          {
            kind: "labeled",
            label: "기존 접근",
            items: [
              "하나의 컴포넌트에서 조건문을 사용하여 단계별 레이아웃과 버튼을 분기 처리하는 방식으로 구현",
              "단계가 추가될수록 조건문이 증가하여 코드 구조가 복잡해지고 가독성과 유지보수성이 저하되는 구조적 한계 존재",
            ],
          },
          {
            kind: "labeled",
            label: "해결",
            items: [
              "단계별로 달라지는 레이아웃과 버튼 영역에 유연하게 대응할 수 있도록 컴포넌트 조합 방식의 합성 컴포넌트 패턴을 적용하여 구조 개선",
              "props를 통해 단계별 레이아웃과 버튼 영역을 제어할 수 있도록 설계하여 재사용 가능한 구조로 개선",
              "조건문 분기 방식에서 컴포넌트 조합 방식으로 변경하여 코드 복잡도를 낮추고 유지보수성과 확장성을 고려한 구조로 개선",
            ],
          },
          {
            kind: "labeled",
            label: "회고",
            items: [
              "퍼널 UI 구조를 설계하는 경험을 통해 변경과 확장을 고려한 컴포넌트 구조 설계가 유지보수에 중요하다는 점을 이해하고, 컴포넌트 조합 방식의 구조 설계 역량을 기를 수 있었습니다.",
              "추후에는 합성 컴포넌트 구조를 기반으로, 공통 컴포넌트 간 상태를 공유할 수 있는 구조 설계 방식도 적용해보고자 합니다.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "syrub",
    title: "Syrub",
    subtitle:
      "시니어 사용자를 대상으로 관심사 기반 매칭과 채팅 기능을 제공하는 데이팅 애플리케이션",
    period: "2025.02.28 – 2025.03.09",
    role: "Frontend Developer · QA 테스터",
    techStack: ["JavaScript", "React Native", "Redux", "AsyncStorage"],
    contributions: [
      "앱 업데이트 전 베타 버전 QA 및 UI·UX 개선",
      "AsyncStorage 기반 앱 최초 실행 공지사항 상단 바 구현",
      "반복 터치에 따른 토스트 중복 노출 방지 Custom Hook 구현",
      "iOS 키보드 노출 시 입력 영역이 가려지는 문제 개선",
    ],
    // Figma 프레임(node 10235-517 → 10238-586) 내용을 순서대로 옮긴 상세.
    detail: [
      {
        // 프로젝트 소개 위 대표 목업 블록 (제목 없이 이미지만, 50%).
        blocks: [
          {
            kind: "image",
            src: "/syrub/mock-up.png",
            alt: "시럽 앱 화면 목업 — 추천·관심 탭",
            width: "half",
          },
        ],
      },
      {
        heading: "프로젝트 소개",
        blocks: [
          {
            kind: "text",
            text: "어플리케이션 버전 업데이트 이전, 어플리케이션 베타 버전을 QA를 통해 사용자 테스트를 진행하고 UI·UX 또는 기능 관련 보수 작업을 진행하는 것을 목적으로 진행했습니다.",
          },
        ],
      },
      {
        heading: "담당 업무",
        blocks: [
          {
            kind: "list",
            items: [
              "TestFlight를 통한 베타 버전의 어플리케이션 QA 진행",
              "테스트를 통해 발견한 에러 사항을 문제점, 발생 위치 및 발생 시점 등으로 구체화하여 문서화",
              "UI·UX 관련 보수 작업 및 업데이트 알림을 위한 신규 기능 구현 참여",
            ],
          },
        ],
      },
      {
        heading: "기술적 구현 사항",
        blocks: [
          {
            kind: "list",
            items: [
              "배너 터치 이벤트가 연속으로 발생할 경우 toast 메시지가 중첩 노출되는 문제를 해결하기 위해, toast 노출 중에는 추가 호출이 발생하지 않도록 제한하는 CustomHook을 구현.",
              "iOS 환경에서 키보드 노출 시 입력 필드가 가려지는 UX 문제를 해결하기 위해, keyboard-aware-scroll-view를 적용하여 포커스된 입력 필드로 자동 스크롤되도록 구현.",
              "앱 업데이트 이후 최초 접속 시점을 기준으로 공지사항 상단 탭을 7일 동안 노출하는 기능 구현.",
              "앱 최초 접속 시 사용자 온보딩을 위한 튜토리얼 툴팁을 1회 노출하는 기능 구현.",
            ],
          },
        ],
      },
      {
        heading: "1. 키보드 노출 시 입력 필드가 가려지는 이슈 해결",
        blocks: [
          {
            kind: "image",
            src: "/syrub/trouble-shooting1.png",
            alt: "자기소개 입력 화면 — 키보드 노출 시 입력 영역 가림 개선 전/후",
            width: "half",
          },
          {
            kind: "labeled",
            label: "문제",
            items: [
              "iOS 환경에서 키보드 노출 시 textarea 하단 입력 영역이 가려지는 문제 발생",
              "사용자가 입력 내용을 확인하기 어려워 서비스 사용성 저하 우려",
            ],
          },
          {
            kind: "labeled",
            label: "기존 접근",
            items: [
              "scrollTo를 활용해 키보드 높이만큼 수동 스크롤 처리 시도",
              "기기별 화면 크기 및 키보드 높이 차이로 인해 스크롤 위치가 일관되지 않는 문제 우려",
            ],
          },
          {
            kind: "labeled",
            label: "해결",
            items: [
              "KeyboardAwareScrollView를 도입하고 입력 필드에 ref를 연결하여 focus 시 자동으로 해당 영역까지 스크롤되도록 개선 → 입력 필드 가림 현상 해소로 iOS 환경에서의 사용자 입력 흐름 개선",
            ],
          },
          {
            kind: "labeled",
            label: "회고",
            items: [
              "TabView 구조에서는 KeyboardAvoidingView가 기대한 방식으로 동작하지 않는다는 점을 분석하며, 레이아웃 구조에 따라 적절한 UI 대응 방식이 필요함을 이해하게 된 계기였습니다.",
            ],
          },
        ],
      },
      {
        heading: "2. Toast 메시지 중첩 노출되는 이슈 해결",
        blocks: [
          {
            kind: "image",
            src: "/syrub/trouble-shooting2.png",
            alt: "채팅 목록 화면 — 상단 안내 토스트 배너",
            width: "half",
          },
          {
            kind: "labeled",
            label: "문제",
            items: [
              "배너 영역의 터치 이벤트가 연속적으로 발생할 경우, toast 메시지가 호출 횟수만큼 중첩되어 노출되는 문제 발생",
              "토스트 메시지 반복 노출 및 호출 횟수만큼 노출 시간이 누적되어 사용자 경험 저하",
            ],
          },
          {
            kind: "labeled",
            label: "기존 접근",
            items: [
              "첫 터치 이후 일정 시간 동안 배너 요소를 비활성화하여 중첩 호출을 방지",
              "동일한 이슈 발생 시 로직을 반복적으로 구현해야 하는 문제가 우려되는 구조 → 재사용성과 유지보수성 측면 한계 O",
            ],
          },
          {
            kind: "labeled",
            label: "해결",
            items: [
              "Toast 호출 상태를 모듈 스코프로 관리하여 중복 호출 여부를 제어하는 로직 구현",
              "해당 로직을 Custom Hook으로 분리하여 다양한 컴포넌트에서 재사용 가능하도록 개선",
              "Toast가 이미 노출 중일 경우 추가 호출을 차단하고, 일정 시간 이후 상태를 초기화하도록 처리",
            ],
          },
          {
            kind: "labeled",
            label: "회고",
            items: [
              "단순 문제 해결을 넘어, 유지보수성과 재사용성을 고려한 설계가 중요하다는 것을 체감했습니다.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "synol-admin",
    title: "Synol Admin",
    subtitle:
      "시니어 모임 서비스 Synol과 데이팅 서비스 Syrub의 회원 및 운영 업무를 관리하는 통합 Admin 서비스",
    period: "2025.02.14 – 2025.03.10",
    role: "Frontend Developer",
    techStack: ["React", "TypeScript", "TanStack Query", "REST API"],
    contributions: [
      "SMS 전송 페이지의 레거시 코드 분석 및 기능 개선·리팩토링",
      "REST API 연동을 통한 회원 목록 조회 및 전체 선택 기능 구현",
      "필터별로 중복된 onChange 로직을 동적 핸들러로 통합하고 필터 옵션을 상수화하여 유지보수성 개선",
      "중복 API 호출과 불필요한 리렌더링을 개선하여 Lighthouse 성능 점수 75점 → 87점 향상",
    ],
    detail: [
      {
        heading: "프로젝트 개요",
        blocks: [
          {
            kind: "text",
            text: "어드민 웹사이트의 SMS 전송 페이지 내에서 기능을 개선하여 운영 효율성을 높이고, 코드의 구조를 개선하여 유지보수성을 향상시키고자 했습니다.",
          },
        ],
      },
      {
        heading: "담당 업무",
        blocks: [
          {
            kind: "list",
            items: [
              "회원 테이블 전체 선택 기능 구현",
              "사내 업무 수행 시 발생하는 문제 탐색 및 개선 사항 도출",
              "유지보수가 어려운 레거시 코드의 구조 개선 및 리팩토링",
            ],
          },
        ],
      },
      {
        heading: "주요 수행 내용",
        blocks: [
          {
            kind: "list",
            items: [
              "전체 회원 대상 SMS 발송 시 10명씩 개별 선택이 필요했던 비효율적인 작업 흐름을 개선하기 위해 전체 선택 기능 구현",
              "회원 데이터 필터링 시 잘못된 페이지 계산으로 인해 빈 페이지가 생성되는 문제를 발견하여 계산 로직 수정을 통해 사용자 혼란 방지",
              "필터 옵션마다 반복적으로 작성된 로직으로 인해 가독성과 유지보수성이 떨어지는 문제 개선",
              "다양한 형식에 대응하여 한가지의 날짜 형식으로 변환되도록 날짜 포맷 변환 함수를 제작하여 데이터 가독성 향상",
            ],
          },
        ],
      },
      {
        heading: "성과 및 배운점",
        blocks: [
          {
            kind: "list",
            items: [
              "사내 업무 수행 및 유지보수 관점에서 개선 포인트를 고민하고 직접 적용해보며, 운영 효율성과 유지보수성을 함께 고려하는 시각을 기를 수 있었습니다.",
              "기능 개선을 통해 사내 직원의 반복 작업으로 인한 불편을 해소하고 업무 효율 향상에 기여했습니다.",
            ],
          },
        ],
      },
      {
        heading: "1. 회원 데이터 전체 선택 기능 구현",
        blocks: [
          {
            kind: "labeled",
            label: "문제",
            items: [
              "전체 회원 대상 SMS 발송 시 전체 선택 기능 부재로 인해, 화면에 노출된 일부 데이터(10건)만 선택 가능하여 반복 작업이 발생하는 비효율 존재",
            ],
          },
          {
            kind: "labeled",
            label: "기존 접근",
            items: [
              "전체 선택 버튼 클릭 시 전체 데이터를 API로 호출하는 방식 고려",
              "그러나 데이터 양이 많아 약 3분 이상의 로딩 시간이 발생하여 사용성이 크게 저하되는 문제 발생",
            ],
          },
          {
            kind: "labeled",
            label: "해결",
            items: [
              "초기 렌더링 시 화면 노출에 필요한 데이터와 전체 데이터를 함께 로드하도록 구조 개선",
              "전체 선택 시 추가 API 호출 없이, 미리 로드된 데이터를 상태 List에 반영하는 방식으로 구현 → 이를 통해 사용자 대기 없이 기능을 이용할 수 있도록 개선하여 사용자 경험 향상에 기여",
            ],
          },
          {
            kind: "labeled",
            label: "회고",
            items: [
              "데이터 로딩 시점과 사용자 경험을 함께 고려하는 경험을 통해 사용자 중심 설계 역량을 향상시킬 수 있었습니다.",
            ],
          },
        ],
      },
      {
        heading: "2. 필터링 옵션에 따른 데이터 노출 로직 개선",
        blocks: [
          {
            kind: "labeled",
            label: "문제",
            items: [
              "필터 종류별로 입력 처리 로직이 개별적으로 작성되어 코드 중복이 발생하고 가독성과 유지보수성이 저하되는 문제",
            ],
          },
          {
            kind: "labeled",
            label: "기존 접근",
            items: [
              "각 필터 종류에 대응하는 입력 처리 로직을 개별적으로 구현하여 처리",
              "동일한 이슈 발생 시 로직을 반복적으로 구현해야 하는 문제가 우려되는 구조 → 재사용성과 유지보수성 측면 한계 O",
            ],
          },
          {
            kind: "labeled",
            label: "해결",
            items: [
              "필터 옵션 상수를 별도 파일에서 관리하여 데이터와 로직 분리",
              "필터링 이름만 전달하면 내부에서 해당 옵션을 참조하여 처리하도록 공통 util 함수로 구조 개선 → 함수 호출 방식 단순화 및 입력 처리 로직 통합을 통해 중복 코드 제거 및 유지보수성 향상",
            ],
          },
          {
            kind: "labeled",
            label: "회고",
            items: [
              "반복되는 로직을 공통화하는 경험을 통해 로직을 단순히 구현하는 것보다, 변경과 확장을 고려한 구조로 설계하는 것이 장기적인 유지보수에 중요하다는 점을 배울 수 있었습니다.",
            ],
          },
        ],
      },
    ],
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
