# 방지영 포트폴리오 사이트 — 구현 설계 문서

> **AI 코딩 어시스턴트 (Claude Code 등) 사용 안내**
> 이 문서는 위에서 아래로 읽고 §8(구현 순서)의 Phase 순서대로 구현하세요. §2(디자인 시스템), §4(프로젝트 데이터)는 그대로 사용하고, 명시되지 않은 디테일만 컨벤션에 따라 결정하세요. 추가로 결정이 필요한 항목이 있으면 코드 작성 전에 먼저 질문하세요.

---

## 1. 기술 스택

| 카테고리 | 선택 | 비고 |
|---|---|---|
| Framework | Next.js 14+ (App Router) | TypeScript |
| Language | TypeScript | strict mode |
| Styling | Tailwind CSS v3 | JIT |
| Animation | Framer Motion | 최소한, fade/slide만 |
| Theme | next-themes | 다크모드 토글 |
| Font | Pretendard Variable | jsDelivr CDN |
| Node | 18+ | |

설치:
```bash
npx create-next-app@latest portfolio --typescript --tailwind --app --eslint
cd portfolio
npm install framer-motion next-themes
```

---

## Design Tokens (Colors & Typography)

원본 레퍼런스: https://www.leeboa.com

---

###  Colors

#### 토큰 정의 (Tailwind)

`tailwind.config.js` 의 `theme.extend.colors` 에 다음을 머지합니다.

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx,js,jsx}', './components/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E0E12',

        paper: {
          DEFAULT: '#ECECF2',   // 페이지 배경
          soft:    '#F5F5F8',   // 보조 배경
          card:    '#FFFFFF',   // 카드 표면
        },

        pink: {
          DEFAULT: '#F39FB8',   // Primary CTA · 로고
          deep:    '#E07799',   // hover / pressed
          soft:    '#FBE0EA',   // tint 배경
        },

        mint: {
          DEFAULT: '#62E6C2',   // 점·구두점 전용 액센트
          soft:    '#D6F7EC',
        },

        muted: '#9799A6',       // 캡션·메타
        line:  '#D7D7DE',       // 보더·디바이더
      },
    },
  },
};
```

#### 팔레트 (8개 핵심)

| Tailwind 클래스 | Hex | Role | 사용 비율 |
|---|---|---|---|
| `bg-paper` / `text-paper` | `#ECECF2` | 페이지 배경 (라벤더-그레이) | **60%** |
| `bg-ink` / `text-ink` | `#0E0E12` | 본문 텍스트 · 헤딩 · 보더 | **25%** |
| `bg-pink` / `text-pink` | `#F39FB8` | Primary CTA · 로고 (Bubblegum) | **10%** |
| `bg-mint` / `text-mint` | `#62E6C2` | 점·구두점 액센트 (Mint) | **5%** |
| `bg-paper-soft` | `#F5F5F8` | 보조 배경 | — |
| `bg-paper-card` | `#FFFFFF` | 카드 표면 | — |
| `bg-pink-deep` | `#E07799` | Primary hover/pressed | — |
| `bg-pink-soft` | `#FBE0EA` | Pink tint 배경 | — |
| `text-muted` | `#9799A6` | 캡션·메타 | — |
| `border-line` | `#D7D7DE` | 보더·디바이더 | — |

#### 사용 규칙

1. **60 / 25 / 10 / 5 비율** 유지 — 한 화면에 Pink는 CTA 1개 분량.
2. **Mint는 면적이 아니라 점 크기로만** 사용합니다.
   - ✅ 헤드라인 옆 작은 도트, 활성 인디케이터, 체크 아이콘
   - ❌ 카드/섹션 배경, 버튼 배경, 큰 면적의 일러스트
3. **배경에는 도트 텍스처**를 깔아 종이 질감을 만듭니다 (아래 "배경 텍스처" 섹션 참조).
4. 새로운 색을 즉흥적으로 추가하지 않습니다 — 모든 색은 위 토큰을 통해서만.

#### 배경 텍스처

원본 사이트의 시그니처. `globals.css` 에 추가:

```css
body {
  @apply bg-paper text-ink;
  background-image: radial-gradient(rgba(14, 14, 18, 0.045) 1px, transparent 1.4px);
  background-size: 7px 7px;
}
```

또는 Tailwind config 에 등록해서 클래스로 쓰는 방법:

```js
// tailwind.config.js → theme.extend
backgroundImage: {
  'dot-texture': 'radial-gradient(rgba(14,14,18,0.045) 1px, transparent 1.4px)',
},
backgroundSize: {
  'dot-texture': '7px 7px',
},
```

```html
<body class="bg-paper bg-dot-texture bg-[length:7px_7px] text-ink">
```

#### Focus ring

모든 포커스 가능한 요소는 핑크 링을 유지합니다.

```css
*:focus-visible {
  outline: 2px solid theme('colors.pink.deep');
  outline-offset: 3px;
}
```

---

###  Typography

#### 폰트 패밀리

전부 Google Fonts에서 무료로 가져옵니다.

| Role | Font | Weights | 용도 |
|---|---|---|---|
| **Display** | `Archivo Black` | 900 | H1 · H2 · H3 (헤드라인 전용, 항상 UPPERCASE) |
| **Body / UI** | `Archivo` + `Noto Sans KR` | 400 / 500 / 700 | 본문, H4, UI 라벨 |
| **Mono** | `Space Mono` | 400 / 700 | 버튼 라벨, 메타 정보, 캡션 (UPPERCASE + 자간 +8%) |

#### Google Fonts 로드

`app/layout.tsx` (Next.js App Router) 또는 `_document.tsx` 의 `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;700&family=Space+Mono:wght@400;700&family=Noto+Sans+KR:wght@400;500;700;900&display=swap"
  rel="stylesheet"
/>
```

또는 Next.js `next/font/google` 사용 시:

```ts
import { Archivo, Archivo_Black, Space_Mono, Noto_Sans_KR } from 'next/font/google';

export const archivo = Archivo({ subsets: ['latin'], weight: ['400','500','700'], variable: '--font-archivo' });
export const archivoBlack = Archivo_Black({ subsets: ['latin'], weight: '400', variable: '--font-archivo-black' });
export const spaceMono = Space_Mono({ subsets: ['latin'], weight: ['400','700'], variable: '--font-space-mono' });
export const notoKR = Noto_Sans_KR({ subsets: ['latin'], weight: ['400','500','700','900'], variable: '--font-noto-kr' });
```

#### Tailwind 설정

`tailwind.config.js` → `theme.extend`:

```js
fontFamily: {
  display: ["'Archivo Black'", "'Noto Sans KR'", 'system-ui', 'sans-serif'],
  sans:    ["'Archivo'", "'Noto Sans KR'", 'system-ui', 'sans-serif'],
  mono:    ["'Space Mono'", 'ui-monospace', 'monospace'],
},

fontSize: {
  // 헤딩은 clamp() 로 반응형. 두 번째 인자에 line-height + letter-spacing 동시 지정.
  'h1': ['clamp(56px, 9vw, 88px)', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
  'h2': ['clamp(36px, 5vw, 56px)', { lineHeight: '1',    letterSpacing: '-0.01em' }],
  'h3': ['clamp(24px, 3vw, 32px)', { lineHeight: '1.1',  letterSpacing: '-0.005em' }],
  'h4': ['20px', { lineHeight: '1.25' }],
  'body':  ['16px', { lineHeight: '1.55' }],
  'small': ['13px', { lineHeight: '1.5' }],
  'meta':  ['12px', { lineHeight: '1.4', letterSpacing: '0.08em' }],
},

letterSpacing: {
  caps: '0.08em',   // 메타·라벨용
  tight: '-0.01em', // 디스플레이 헤딩용
},
```

#### 타입 스케일

7단계 (헤딩 4 + 본문 2 + 메타 1).

| Token | Class | Font | Size | Line | 비고 |
|---|---|---|---|---|---|
| H1 | `font-display text-h1 uppercase` | Archivo Black | 88px (clamp 56–132) | 0.95 | tracking-tight |
| H2 | `font-display text-h2 uppercase` | Archivo Black | 56px | 1.0 | tracking-tight |
| H3 | `font-display text-h3 uppercase` | Archivo Black | 32px | 1.1 | tracking-tight |
| H4 | `font-sans font-bold text-h4` | Archivo 700 | 20px | 1.25 | — |
| Body | `font-sans text-body` | Archivo 400 + Noto KR | 16px | 1.55 | — |
| Small | `font-sans text-small text-muted` | Archivo 400 | 13px | 1.5 | muted 색상 |
| Meta | `font-mono text-meta tracking-caps uppercase text-muted` | Space Mono 400 | 12px | — | 모노 + UPPER |

#### 글로벌 헤딩 기본값 (선택)

`globals.css` 에 추가하면 `<h1>`~`<h4>` 가 자동으로 시스템 스타일을 받습니다.

```css
@layer base {
  h1 { @apply font-display text-h1 uppercase; }
  h2 { @apply font-display text-h2 uppercase; }
  h3 { @apply font-display text-h3 uppercase; }
  h4 { @apply font-sans font-bold text-h4; }
  body { @apply font-sans text-body text-ink; }
}
```

#### 사용 예시

```tsx
<header>
  <p className="font-mono text-meta tracking-caps uppercase text-muted">
    01 — Selected Projects
  </p>
  <h1 className="font-display text-h1 uppercase">
    Intuitive UI
  </h1>
  <p className="font-sans text-body max-w-prose">
    사용자의 작은 행동까지 관찰하며 더 직관적인 인터페이스를 설계합니다.
  </p>
  <p className="font-sans text-small text-muted">
    캡션, 메타 정보, 보조 설명.
  </p>
</header>
```

#### 헤딩 작성 규칙

1. **H1 ~ H3 은 항상 UPPERCASE** (`uppercase` 클래스). 원본 사이트의 핵심 인상.
2. 헤딩에는 **이모지·물음표·느낌표를 쓰지 않습니다.**
3. 헤딩 옆 강조가 필요할 땐 **민트 도트**(`<span className="inline-block w-[0.4em] h-[0.4em] rounded-full bg-mint align-top ml-1" />`)를 한 개만 붙입니다.
4. 한글/영문 혼용 시 영문은 Archivo, 한글은 Noto Sans KR로 자동 폴백됩니다 — 별도 처리 불필요.
5. 본문 단락에는 `max-w-prose` 또는 `max-w-[640px]` 정도로 측정 폭 제한.


--- 

# Section Title (OVERVIEW)

`OVERVIEW` 처럼 페이지에 등장하는 **대문자 섹션 타이틀** 스타일 정의.
원본 사이트의 대형 와이드 그로테스크 헤드라인 패밀리에 속하는 토큰입니다.

---

## 스펙

| 속성 | 값 |
|---|---|
| **폰트** | `Archivo Black` (fallback: `'Noto Sans KR'`, `system-ui`) |
| **Weight** | 900 (Archivo Black 은 단일 weight) |
| **Size** | `clamp(48px, 7vw, 68px)` — 모바일 48px → 데스크탑 68px |
| **Line-height** | `0.95` |
| **Letter-spacing** | `-0.01em` (tracking-tight) |
| **Text-transform** | `UPPERCASE` |
| **Color** | `text-ink` (#0E0E12) |
| **Margin** | top `0`, bottom `24px` (sp-5) |

> Section title 은 디스플레이 H1 과 같은 패밀리이며, H2(`56px`) 보다 큰 페이지-레벨 타이틀입니다.

---

## Tailwind 클래스 (그대로 복사)

### 기본형

```html
<h1 class="font-display font-black uppercase tracking-tight text-ink leading-[0.95] text-[clamp(48px,7vw,88px)]">
  OVERVIEW
</h1>
```

### 토큰화해서 쓸 경우

`tailwind.config.js` → `theme.extend`:

```js
fontSize: {
  'section-title': ['clamp(48px, 7vw, 88px)', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
},
```

```html
<h1 class="font-display uppercase text-section-title text-ink">
  OVERVIEW
</h1>
```

### `@layer components` 로 등록 (가장 깔끔)

`globals.css`:

```css
@layer components {
  .section-title {
    @apply font-display uppercase text-ink leading-[0.95] tracking-tight;
    font-size: clamp(48px, 7vw, 88px);
  }
}
```

```html
<h1 class="section-title">OVERVIEW</h1>
```

---

## React 사용 예

```tsx
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="font-display uppercase text-ink leading-[0.95] tracking-tight text-[clamp(48px,7vw,88px)]">
      {children}
    </h1>
  );
}

// usage
<SectionTitle>Overview</SectionTitle>
<SectionTitle>Selected Projects</SectionTitle>
<SectionTitle>Contact</SectionTitle>
```

---

## 작성 규칙

1. **항상 UPPERCASE.** 컴포넌트 안에서 `uppercase` 클래스로 처리하면 라벨은 자연스럽게 적기 가능 (`"Overview"` → `OVERVIEW`).
2. **한 페이지당 1개** 원칙. 같은 레벨 타이틀이 두 개 이상이면 H2(`text-h2`)로 강등.
3. **이모지·물음표·느낌표 금지.**
4. 강조가 필요할 땐 끝에 **민트 도트** 한 개:
   ```html
   <h1 class="section-title">
     OVERVIEW
     <span class="inline-block w-[0.4em] h-[0.4em] rounded-full bg-mint align-top ml-1"></span>
   </h1>
   ```
5. 영문/한글 혼용 시 Archivo Black → Noto Sans KR Black(900) 으로 자동 폴백되므로 별도 처리 불필요.

---

### button style

Tailwind CSS 기준. 두 가지 버튼 스타일을 정의합니다.
모두 `rounded-full` (pill) 형태이며, 라벨은 Space Mono 권장.

---

#### 변형 (Variants)

| 이름 | 기본 배경 | 기본 글자 | Hover 배경 | Hover 글자 | 용도 |
|---|---|---|---|---|---|
| **`primary`** | `bg-pink` (#F39FB8) | `text-ink` | `bg-white` | `text-ink` | 핵심 CTA — "See on GitHub", "Contact" 등. 한 화면에 1개 원칙. |
| **`secondary`** | `bg-white` | `text-ink` | `bg-mint` (#62E6C2) | `text-ink` | 보조 액션 — "Resume", "View More" 등. |

> 두 변형 모두 **테두리 1px**(기본 색 = 배경 색)을 유지해 호버 시 윤곽이 흔들리지 않게 합니다.

---

#### Tailwind 클래스 (그대로 복사)

##### Primary

```html
<button
  class="
    inline-flex items-center justify-center gap-2
    rounded-full border border-pink bg-pink
    px-6 py-3
    font-mono text-sm uppercase tracking-[0.02em]
    text-ink
    transition-colors duration-200 ease-out
    hover:bg-white hover:border-ink
    active:translate-y-px
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-deep focus-visible:outline-offset-[3px]
    disabled:opacity-45 disabled:cursor-not-allowed
  "
>
  See on GitHub
</button>
```

##### Secondary

```html
<button
  class="
    inline-flex items-center justify-center gap-2
    rounded-full border border-line bg-white
    px-6 py-3
    font-mono text-sm uppercase tracking-[0.02em]
    text-ink
    transition-colors duration-200 ease-out
    hover:bg-mint hover:border-mint
    active:translate-y-px
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-deep focus-visible:outline-offset-[3px]
    disabled:opacity-45 disabled:cursor-not-allowed
  "
>
  Resume
</button>
```

---

#### React 컴포넌트 (선택)

이름을 지정해서 호출할 수 있도록 단일 컴포넌트로 추상화:

```tsx
// components/Button.tsx
import { ButtonHTMLAttributes, forwardRef } from 'react';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full border ' +
  'font-mono uppercase tracking-[0.02em] text-ink ' +
  'transition-colors duration-200 ease-out ' +
  'active:translate-y-px ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-deep focus-visible:outline-offset-[3px] ' +
  'disabled:opacity-45 disabled:cursor-not-allowed';

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-4 text-[15px]',
};

const variants: Record<Variant, string> = {
  primary:   'bg-pink border-pink hover:bg-white hover:border-ink',
  secondary: 'bg-white border-line hover:bg-mint hover:border-mint',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', ...rest }, ref) => (
    <button
      ref={ref}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    />
  ),
);
Button.displayName = 'Button';
```

##### 사용 예

```tsx
<Button variant="primary">See on GitHub</Button>
<Button variant="secondary">Resume</Button>

<Button variant="primary" size="lg">Contact me</Button>
<Button variant="secondary" size="sm">More</Button>
```

---

#### 사이즈 스펙

| Size | Padding | Font size | 용도 |
|---|---|---|---|
| `sm` | `px-4 py-2` (16/8) | 12px | 인라인, 카드 내부 |
| `md` (default) | `px-6 py-3` (24/12) | 14px | 일반 CTA |
| `lg` | `px-7 py-4` (28/16) | 15px | 히어로 CTA |

---

#### 상태별 명세

##### `primary`

| 상태 | 배경 | 글자 | 테두리 |
|---|---|---|---|
| Default | `#F39FB8` (pink) | `#0E0E12` (ink) | `#F39FB8` |
| Hover | `#FFFFFF` (white) | `#0E0E12` (ink) | `#0E0E12` (ink) |
| Active | hover + `translateY(1px)` | — | — |
| Focus | (Default 위에) outline 2px `#E07799`, offset 3px | — | — |
| Disabled | opacity 0.45, `cursor: not-allowed` | — | — |

##### `secondary`

| 상태 | 배경 | 글자 | 테두리 |
|---|---|---|---|
| Default | `#FFFFFF` (white) | `#0E0E12` (ink) | `#D7D7DE` (line) |
| Hover | `#62E6C2` (mint) | `#0E0E12` (ink) | `#62E6C2` (mint) |
| Active | hover + `translateY(1px)` | — | — |
| Focus | (Default 위에) outline 2px `#E07799`, offset 3px | — | — |
| Disabled | opacity 0.45, `cursor: not-allowed` | — | — |

---

#### 모션

- **전환**: `transition-colors duration-200 ease-out` — 색 변경 200ms.
- **Active**: `translateY(1px)` 만 (스케일 변형 없음 — 도구처럼 단단한 느낌).
- **bounce·scale 금지**.

---

#### 작성 규칙

1. **한 화면에 `primary` 는 1개 원칙.** 두 개 이상 CTA가 필요하면 두 번째는 `secondary`.
2. 라벨은 **항상 UPPERCASE** + Space Mono. 한국어 라벨일 땐 `uppercase` 클래스 제거하고 그대로.
3. **아이콘 + 텍스트 조합 시** `gap-2` 유지, 아이콘은 16px.
4. **둘 다 `rounded-full`** — 반각 라운드(`rounded-md`, `rounded-pill` 등)는 사용하지 않음.
5. 호버 시 배경이 흰색/민트로 바뀌어도 **글자색은 ink 그대로** 유지 (대비 보장).

---

# leeboa Portfolio — Card Token

콘텐츠 카드 스타일 정의. 기본은 흰 표면 + 연한 핑크 테두리.
**Hover 시 살짝 커지고 테두리가 두꺼워지는** 인터랙티브 카드입니다.

---

## 토큰 선결 — `PINK10`

원본 시스템의 `pink-soft` 토큰(`#FBE0EA`)을 `PINK10`(가장 옅은 핑크 tint)으로 매핑합니다.
이미 `tailwind.config.js` 에 정의된 경우 그대로 사용:

```js
// theme.extend.colors.pink
{
  DEFAULT: '#F39FB8',  // PINK50 (기본)
  deep:    '#E07799',  // PINK70 (hover/pressed)
  soft:    '#FBE0EA',  // PINK10 ← 카드 테두리 기본값
}
```

> 머지 안 됐다면 위 컬러 블록을 추가하세요.

---

## 스펙

| 속성 | 기본 | Hover |
|---|---|---|
| 배경 | `bg-white` (#FFFFFF) | (동일) |
| 테두리 색 | `border-pink-soft` (#FBE0EA, PINK10) | `border-pink` (#F39FB8, PINK50) |
| 테두리 두께 | `1px` | `2px` |
| 모서리 | `rounded-2xl` (16px) | (동일) |
| 크기 | `scale-100` | `scale-[1.02]` (살짝 확대) |
| 그림자 | 없음 | 없음 (그림자 대신 테두리 강조) |
| 패딩 | `p-6` (24px) — 작은 카드는 `p-5`, 큰 카드는 `p-8` | (동일) |
| 전환 | `transition-all duration-200 ease-out` | — |

> 두께가 `1px → 2px` 로 늘어날 때 발생하는 1px 레이아웃 시프트는 `scale(1.02)` 변환이 흡수해 거의 보이지 않습니다.
> 시프트가 거슬리면 **대안 방식** 섹션의 `outline` 패턴을 사용하세요.

---

## Tailwind 클래스 (그대로 복사)

### 기본형

```html
<article
  class="
    bg-white border border-pink-soft rounded-2xl p-6
    transition-all duration-200 ease-out
    hover:border-2 hover:border-pink hover:scale-[1.02]
    cursor-pointer
  "
>
  <!-- 카드 내용 -->
</article>
```

### 링크 카드 (전체가 클릭 가능)

```html
<a
  href="/projects/intuitive-ui"
  class="
    block bg-white border border-pink-soft rounded-2xl p-6
    transition-all duration-200 ease-out
    hover:border-2 hover:border-pink hover:scale-[1.02]
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-deep focus-visible:outline-offset-[3px]
    no-underline text-ink
  "
>
  <h3 class="font-display uppercase text-h3 mb-2">Intuitive UI</h3>
  <p class="font-sans text-body text-muted">
    사용자의 작은 행동까지 관찰하며 더 직관적인 인터페이스를 설계합니다.
  </p>
</a>
```

### `@layer components` 로 등록 (권장)

`globals.css`:

```css
@layer components {
  .card {
    @apply bg-white border border-pink-soft rounded-2xl p-6
           transition-all duration-200 ease-out
           hover:border-2 hover:border-pink hover:scale-[1.02];
  }
}
```

```html
<article class="card">...</article>
```

---

## React 컴포넌트

```tsx
// components/Card.tsx
import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean; // hover 효과 on/off
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ interactive = true, className = '', ...rest }, ref) => (
    <div
      ref={ref}
      className={[
        'bg-white border border-pink-soft rounded-2xl p-6',
        'transition-all duration-200 ease-out',
        interactive && 'hover:border-2 hover:border-pink hover:scale-[1.02] cursor-pointer',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    />
  ),
);
Card.displayName = 'Card';
```

### 사용 예

```tsx
<Card>
  <h3 className="font-display uppercase text-h3 mb-2">Intuitive UI</h3>
  <p className="text-body text-muted">짧은 설명…</p>
</Card>

{/* 정적 카드 (호버 효과 없음) */}
<Card interactive={false}>
  <p>고정 정보 카드</p>
</Card>
```

---

## 대안 방식 — 레이아웃 시프트 0

테두리 두께 변경으로 인한 1px 시프트를 완전히 없애려면 **항상 2px transparent 보더를 유지**하거나 **outline 을 사용**합니다.

### A. 항상 2px 보더, 색만 변경 (가장 안전)

```html
<article
  class="
    bg-white border-2 border-pink-soft rounded-2xl p-6
    transition-all duration-200 ease-out
    hover:border-pink hover:scale-[1.02]
  "
>
  ...
</article>
```

> 두께 변화가 시각적으로 사라지지만, 색 대비 + 스케일로 충분히 "두꺼워진" 느낌을 줍니다.

### B. 보더 1px 유지 + outline 으로 2px 추가

```html
<article
  class="
    bg-white border border-pink-soft rounded-2xl p-6
    transition-all duration-200 ease-out
    hover:outline hover:outline-2 hover:outline-pink hover:-outline-offset-[1px]
    hover:scale-[1.02]
  "
>
  ...
</article>
```

> `outline` 은 레이아웃에 영향 없음. 두께 변화가 시각적으로 명확합니다.

---

## 카드 내부 — 목록 (bullet / numbered)

카드 안의 `<ul>` / `<ol>` 마커(불렛 점, 숫자)는 **PINK10** (`#FBE0EA` = `text-pink-soft`) 으로 통일합니다.
본문 텍스트는 그대로 `text-ink`, 마커만 핑크로 분리해 부드러운 리듬을 줍니다.

> ⚠ PINK10 은 매우 옅은 톤입니다. 가독성이 더 필요하면 `text-pink` (PINK50, #F39FB8) 로 한 단계 올리세요. 두 옵션 모두 아래에 표기.

### Tailwind (`marker:` variant)

```html
<!-- 불렛 목록 -->
<ul class="list-disc list-outside pl-5 space-y-1 marker:text-pink-soft text-ink">
  <li>사용자 행동 데이터 수집</li>
  <li>인터랙션 패턴 분석</li>
  <li>UI 개선 제안</li>
</ul>

<!-- 숫자 목록 -->
<ol class="list-decimal list-outside pl-6 space-y-1 marker:text-pink-soft marker:font-mono text-ink">
  <li>리서치</li>
  <li>프로토타이핑</li>
  <li>구현</li>
</ol>
```

> `marker:font-mono` 를 추가하면 숫자가 Space Mono 로 렌더되어 시스템의 메타·라벨 톤과 통일됩니다.

### 카드와 함께 쓰는 예시

```html
<article class="card">
  <h3 class="font-display uppercase text-h3 mb-3">Process</h3>
  <ol class="list-decimal list-outside pl-6 space-y-2 marker:text-pink-soft marker:font-mono text-ink">
    <li>사용자 인터뷰</li>
    <li>와이어프레임</li>
    <li>인터랙션 프로토타입</li>
    <li>퍼블리싱</li>
  </ol>
</article>
```

### `@layer components` 로 등록 (권장)

`globals.css`:

```css
@layer components {
  /* 카드 내부 목록 — PINK10 마커 */
  .card ul,
  .list-pink {
    @apply list-disc list-outside pl-5 space-y-1 marker:text-pink-soft text-ink;
  }
  .card ol,
  .list-pink-num {
    @apply list-decimal list-outside pl-6 space-y-1 marker:text-pink-soft text-ink;
    /* 숫자만 모노 */
  }
  .card ol::marker,
  .list-pink-num li::marker {
    font-family: theme('fontFamily.mono');
  }
}
```

이렇게 등록하면 카드 내부의 `<ul>` / `<ol>` 은 별도 클래스 없이 자동 적용됩니다.

```html
<article class="card">
  <ul>
    <li>자동으로 PINK10 불렛이 적용됩니다</li>
    <li>본문은 ink, 마커만 핑크</li>
  </ul>
</article>
```

### 가독성 옵션 비교

| 옵션 | 마커 클래스 | 색상 | 톤 |
|---|---|---|---|
| **PINK10** (기본) | `marker:text-pink-soft` | `#FBE0EA` | 옅고 부드러움 |
| **PINK50** (강조) | `marker:text-pink` | `#F39FB8` | 또렷한 시그니처 핑크 |

> 같은 카드 안에서 두 가지를 섞지 마세요. 페이지 전체에서 하나로 통일.

### 커스텀 마커가 필요한 경우 (점 모양 조정 등)

`list-none` 으로 기본 마커를 끄고 `::before` 로 직접 그릴 수 있습니다.

```html
<ul class="list-none pl-0 space-y-2 text-ink">
  <li class="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-2 before:h-2 before:rounded-full before:bg-pink-soft">
    더 큰 원형 마커가 필요할 때
  </li>
</ul>
```

---

## 작성 규칙

1. **옅은그림자 사용.** 
2. **PINK10 테두리는 카드 전용.** 페이지의 다른 1px 라인은 `border-line` (#D7D7DE) 을 사용합니다.
3. **카드 안에 카드 금지.** 중첩 시 안쪽은 보더 없이 패딩만으로 구분.
4. **`cursor-pointer`** 는 카드가 실제로 클릭 가능할 때만.
5. **그리드 사용 시** 부모에 `gap-6` (24px) 또는 `gap-8` (32px) 이상으로 — 호버 스케일이 옆 카드와 겹치지 않도록.
6. **모서리는 `rounded-2xl` (16px)** 권장. 작게는 `rounded-xl` (12px) 까지 허용, 그 이하 / pill 형태 금지.
7. **카드 내부 `<ul>` / `<ol>` 마커는 항상 PINK10** (또는 페이지 전체에서 PINK50 으로 통일). 본문은 `text-ink` 유지.


---

# Hero (Stats Index)

첫 화면(hero) 디자인 토큰 + Tailwind 마크업.
좌측 아이덴티티, 우측 2×2 인덱스 카드 그리드 레이아웃입니다.
헤더는 별도 컴포넌트로 분리되어 있다고 가정합니다 (여기서는 정의하지 않음).

---

## 구조

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ★ Frontend-Developer                ┌──────┐  ┌──────┐    │
│                                       │ 01·  │  │ 02·  │    │
│  BANG                                 │ Role │  │ Based│    │
│  JIYOUNG                              └──────┘  └──────┘    │
│                                                             │
│  서비스에 몰입하는 개발자●               ┌──────┐  ┌──────┐    │
│                                       │ 03·  │  │ 04·  │    │
│  [Projects] [Email] [GitHub]          │ Ship │  │ Stack│    │
│                                       └──────┘  └──────┘    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

- 좌우 비율: `grid-cols-[1.4fr_1fr]` (모바일에서는 1열)
- 컨테이너: `max-w-[1440px] mx-auto px-20 py-20`
- 인덱스 카드: 2×2, gap 14px

---

## Tailwind 마크업 (그대로 복사)

```html
<main class="
  grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] items-center gap-12 lg:gap-14
  min-h-screen max-w-[1440px] mx-auto px-6 py-14 lg:px-20 lg:py-20
">
  <!-- LEFT — Identity -->
  <div>
    <!-- Eyebrow -->
    <div class="flex items-center gap-2 mb-6 font-mono text-meta tracking-caps uppercase text-muted">
      <span class="text-ink">★</span>
      <span>Portfolio · Index 001</span>
    </div>

    <!-- Name -->
    <h1 class="
      font-display uppercase text-ink
      leading-[0.92] tracking-tight
      text-[clamp(56px,8vw,104px)]
    ">
      BANG<br />JIYOUNG
    </h1>

    <!-- Tagline -->
    <p class="mt-7 mb-9 max-w-[480px] font-sans text-[22px] font-medium text-ink leading-snug">
      서비스에 몰입하는 개발자
      <span class="inline-block w-[0.4em] h-[0.4em] rounded-full bg-mint align-top ml-2 mt-[0.45em]"></span>
    </p>

    <!-- Actions -->
    <div class="flex flex-wrap gap-3">
      <a href="#projects" class="btn btn-primary">Projects</a>
      <a href="mailto:hello@example.com" class="btn btn-secondary">Email</a>
      <a href="https://github.com" class="btn btn-secondary">GitHub</a>
    </div>
  </div>

  <!-- RIGHT — Stats Index -->
  <div class="grid grid-cols-2 gap-3.5">
    <article class="stat-card">
      <div class="stat-label"><span class="text-pink">01</span> · Role</div>
      <div class="stat-value">Frontend<br />Developer</div>
    </article>
    <article class="stat-card">
      <div class="stat-label"><span class="text-pink">02</span> · Based in</div>
      <div class="stat-value">Seoul,<br />Korea</div>
    </article>
    <article class="stat-card">
      <div class="stat-label"><span class="text-pink">03</span> · Shipped</div>
      <div class="stat-value">12+<br />Projects</div>
    </article>
    <article class="stat-card">
      <div class="stat-label"><span class="text-pink">04</span> · Stack</div>
      <div class="stat-value">React<br />Next.js<br />TS</div>
    </article>
  </div>
</main>
```

---

## `@layer components` 등록

`globals.css` 에 추가하면 위 마크업의 `.btn`, `.stat-card` 등이 동작합니다.
(`btn-primary` / `btn-secondary` 가 이미 등록되어 있다면 그 부분은 생략)

```css
@layer components {
  /* ---------- Buttons (재확인용) ---------- */
  .btn {
    @apply inline-flex items-center justify-center gap-2
           font-mono text-[13px] uppercase tracking-[0.04em]
           rounded-full px-6 py-3 border
           transition-colors duration-200 ease-out
           active:translate-y-px
           focus-visible:outline focus-visible:outline-2
           focus-visible:outline-pink-deep focus-visible:outline-offset-[3px];
  }
  .btn-primary   { @apply bg-pink border-pink text-ink hover:bg-white hover:border-ink; }
  .btn-secondary { @apply bg-white border-line text-ink hover:bg-mint hover:border-mint; }

  /* ---------- Stat Index Card ---------- */
  .stat-card {
    @apply bg-white border border-pink-soft rounded-[20px]
           p-5 lg:p-[22px] min-h-[140px] lg:min-h-[168px]
           flex flex-col justify-between
           transition-all duration-200 ease-out
           hover:border-2 hover:border-pink hover:scale-[1.02];
  }
  .stat-label {
    @apply flex items-center gap-1.5
           font-mono text-[11px] tracking-caps uppercase text-muted;
  }
  .stat-value {
    @apply font-display uppercase text-ink
           text-[18px] lg:text-[24px] leading-[1.05] tracking-tight;
  }
}
```

---

## 인덱스 카드 데이터

본인 정보로 교체할 영역.

| 번호 | 라벨 | 값 | 비고 |
|---|---|---|---|
| 01 | Role | Frontend Developer | 직무 |
| 02 | Based in | Seoul, Korea | 위치 |
| 03 | Shipped | 12+ Projects | 누적 프로젝트 수 |
| 04 | Stack | React / Next.js / TS | 핵심 스택 (2–3개) |

> 값은 항상 **두 줄 이내**, 단어 단위로 줄바꿈. `<br />` 로 강제 개행.

### React 데이터화 예시

```tsx
const stats = [
  { n: '01', label: 'Role',     value: ['Frontend', 'Developer'] },
  { n: '02', label: 'Based in', value: ['Seoul,', 'Korea'] },
  { n: '03', label: 'Shipped',  value: ['12+', 'Projects'] },
  { n: '04', label: 'Stack',    value: ['React', 'Next.js', 'TS'] },
];

<div className="grid grid-cols-2 gap-3.5">
  {stats.map((s) => (
    <article key={s.n} className="stat-card">
      <div className="stat-label">
        <span className="text-pink">{s.n}</span> · {s.label}
      </div>
      <div className="stat-value">
        {s.value.map((line, i) => (
          <React.Fragment key={i}>
            {line}{i < s.value.length - 1 && <br />}
          </React.Fragment>
        ))}
      </div>
    </article>
  ))}
</div>
```

---

## 스펙 디테일

### Eyebrow
- 폰트: Space Mono 400 · 12px · tracking 0.08em · UPPERCASE
- 색: `text-muted` (`#9799A6`)
- 앞에 `★` 한 글자 (`text-ink`)

### Name (H1)
- 폰트: Archivo Black
- 크기: `clamp(56px, 8vw, 104px)` — 반응형
- line-height `0.92`, tracking `-0.01em`, UPPERCASE
- 두 줄 권장 (성·이름 분리)

### Tagline
- 폰트: Archivo / Noto Sans KR 500 · 22px
- max-width 480px
- 끝에 **민트 도트** 1개 (`align-top`, `mt-[0.45em]` 로 베이스라인 정렬)

### Actions
- 버튼 3개, gap 12px, wrap 가능
- Primary 1개 (Projects) + Secondary 2개 (Email, GitHub)

### Stat Card
- 배경 `white`, 보더 `pink-soft` (PINK10) 1px
- 모서리 `20px`, 패딩 `22px`
- 최소 높이 `168px` (데스크탑) / `140px` (모바일)
- Hover: 보더 `2px pink` + `scale(1.02)`

---

## 반응형

| 브레이크포인트 | 레이아웃 |
|---|---|
| `lg` (≥1024px) | 좌우 2열 (`1.4fr / 1fr`), 인덱스 카드 2×2 |
| `<lg` (모바일/태블릿) | 1열 스택. 좌측 콘텐츠 → 아래에 인덱스 카드 2×2 |
| `<520px` | 카드 최소 높이 116px, 값 폰트 18px 로 축소 |

---

## 변형 가능 포인트

- **인덱스 카드 4개 → 3개** 로 줄이려면 `grid-cols-3` 으로 변경, 모바일은 그대로 2×2.
- **`Shipped 12+`** 값은 실제 프로젝트 수에 맞춰 갱신. 미정이면 `Since 2024` 같은 시점으로 대체 가능.
- **`★` 아이콘**은 lucide-react 의 `Sparkles` 또는 8잎 꽃 마크 미니 버전으로 교체 가능.
- 카드 hover 효과가 그리드 외부로 잘리면 부모에 `overflow-visible` 명시.


---

## 3. 페이지 구조

| 순번 | 섹션 | ID | 핵심 콘텐츠 |
|---|---|---|---|
| 1 | Hero | `#hero` | 이름, 정체성 한 줄, 빠른 링크 3개 |
| 2 | Skills | `#skills` | 카테고리별 그룹화 |
| 3 | Projects | `#projects` | 3개 케이스 스터디 (메인 섹션) |
| 4 | Experience | `#experience` | 시놀 인턴 (완료) |
| 5 | Now | `#now` | 현재 인턴 (Orinu) 주차별 로그 |
| 6 | Contact | `#contact` | 이메일, GitHub, 전화 |


### 3.1 Hero
- 80vh 또는 100vh 풀스크린
- 좌측 정렬, 큰 이름 `Bang Jiyoung` (display 사이즈)
- 한 줄: `서비스와 팀에 애정을 가지고 몰입하는 개발자`
- 빠른 링크 3개 (chip 스타일): `Projects ↓` / `Contact` / `GitHub`
- 모션: 페이드인 + 살짝 슬라이드업 (initial `{opacity: 0, y: 20}`, duration 0.6s, stagger)


### 3.2 Skills
- 카테고리별 그리드 (Skills.tsx에서 `data/skills.ts` 매핑)
- 각 스킬은 Badge 컴포넌트 (`bg-tint` + `text-text` + thin border, 무채색)
- **숙련도 게이지/별점 금지** — 자기 평가로 신뢰가 깎임

### 3.3 Projects (메인 섹션)
- 섹션 제목 + 한 줄 설명
- **2-col 그리드** (`grid grid-cols-1 md:grid-cols-2 gap-6 items-end`)에 3개의 ProjectCard 배치
- 순서 고정: Zipkok → Syrub → Sinor Admin (3번째 카드는 두 번째 행의 우우측 한 칸에 자동 배치)
- **라우팅·모달 없음.** 카드 자체가 자기완결형 미리보기

**ProjectCard 콘텐츠 (위 → 아래):**

1. **제목** (h3, weight 600)
2. **부제** (small, `text-muted`, 1-2줄)
3. **메타 한 줄** — 기간 · 역할. `ongoing`이면 좌측에 StatusDot + "진행 중"
4. **기술 스택 Badge** (4-5개, 무채색)
5. **디바이더** (얇은 `border` 한 줄)
6. **트러블슈팅 전체** — 각 항목을 TroubleItem 컴포넌트로 렌더
7. **하단 디바이더 + 링크** — GitHub ↗ / 배포 ↗ (있는 것만)

**레이아웃 노트:**
- 카드 높이는 자연 불균등 (Zipkok 5건, Syrub 3건, Sinor Admin 2건). `items-start`로 두고 강제 정렬하지 않음.
- 카드 호버 시 `border` → `border-strong` 전환 (color transition만, scale·shadow 없음)
- 모바일(`<md`)에서는 1-col 자동 스택
- 카드 내부 패딩 `p-6 md:p-8`
- Zipkok 카드는 매우 길어짐 — 의도된 결과. "근거 있는 개발자"를 위해 깊이 그대로 노출

### 3.4 Experience

시놀 인턴 1개 항목 (대형 카드 또는 타임라인)
회사명, 기간 (25.02.14 - 25.03.10), 역할, 정량적 성과:

10건 이상의 UI/UX 관련 유지보수
어드민 SMS 페이지 레거시 코드 리팩토링
QA 기반 에러 문서화 및 에러티켓 Google Sheet → Notion 이관


Projects의 Syrub와 Sinor Admin이 이 인턴 기간의 결과물이라는 점 자연스럽게 연결

### 3.5 Now (신규 — 진행 중인 인턴십 주간 로그)

현재 진행 중인 인턴십을 살아있는 페이지로 보여주는 섹션. 매주 업데이트되는 것을 전제로 설계.

**헤더:**
- 라벨: "Now"
- 회사명: Orinu (h2 사이즈)
- 기간: `2026.05 ~`
- 진행 중 인디케이터: 작은 도트(2-3px, `bg-text` 색, 옵션으로 가벼운 펄스 애니메이션) + "진행 중" 텍스트(`text-muted`)

**본문: 주차별 로그 타임라인**
- 각 주차는 카드 또는 타임라인 노드
- 카드 구성:
  - `Week N` 라벨 (h3 또는 small caps, `text-muted`)
  - 항목 리스트 (불릿 `·` 또는 미니멀 dot)
  - 항목은 한 줄 텍스트 (기술명, 작업명)
- 정렬: **chronological (Week 1이 위, 최신이 아래)** — 학습 여정을 따라가는 흐름
- 카드 사이 좌측에 얇은 세로 디바이더 라인을 그어 타임라인 느낌 (`border` 색, 1px)

**초기 데이터 (Week 1):**
- GitHub setting
- DBeaver 연결
- Docker setting
- WSL installation

**확장성:**
- `data/now.ts`의 `weeks` 배열에 객체만 추가하면 새 주차가 렌더링됨
- 컴포넌트는 데이터 길이에 의존하지 않도록 작성
- Week 항목이 5개 이상으로 늘어나도 레이아웃이 깨지지 않게 자동 wrap 또는 grid 처리

**스타일 노트:**
- Experience(시놀)와 시각적으로 구별되도록 약간 다른 카드 스타일 권장 (예: 좌측 타임라인 라인이 있는 카드)
- "진행 중" 라이브 느낌이 핵심 — 약간의 모션과 도트 인디케이터로 활기를 표현하되, 절제

### 3.6 Contact
- 이메일 (복사 버튼 + mailto 링크)
- GitHub 링크 (아이콘 + 텍스트)
- 전화번호 (`tel:` 링크)
- 폼 없음

---


## 4. 컴포넌트 아키텍처

### 4.1 폴더 구조

```
portfolio/
├── app/
│   ├── layout.tsx                    # 루트 레이아웃 + Pretendard CDN + modal slot
│   ├── page.tsx                      # 메인 단일 페이지 (모든 섹션)
│   ├── globals.css                   # CSS 변수 + Tailwind
│   ├── @modal/                       # 인터셉팅 라우트 슬롯
│   │   ├── default.tsx               # null 반환
│   │   └── (.)projects/
│   │       └── [slug]/
│   │           └── page.tsx          # 모달용 ProjectDetail
│   └── projects/
│       └── [slug]/
│           └── page.tsx              # 풀페이지 ProjectDetail
├── components/
│   ├── layout/
│   │   ├── Container.tsx
│   │   ├── Section.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── Heading.tsx
│   │   ├── Badge.tsx
│   │   ├── Link.tsx
│   │   ├── StatusDot.tsx             # 진행 중 도트 인디케이터
│   │   └── ThemeToggle.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Now.tsx
│   │   └── Contact.tsx
│   ├── now/
│   │   └── WeekLog.tsx               # Now 섹션의 주차별 카드
│   └── projects/
│       ├── ProjectCard.tsx
│       ├── ProjectDetail.tsx
│       ├── ProjectModal.tsx
│       └── TroubleItem.tsx
├── data/
│   ├── projects.ts
│   ├── experience.ts
│   ├── skills.ts
│   └── now.ts
├── lib/
│   └── utils.ts                      # cn() 등 헬퍼
└── public/
    └── images/
```

### 4.2 컴포넌트 책임

- **Container**: 콘텐츠 max-width와 horizontal padding 통일 (`px-6 md:px-8`, `max-w-3xl`)
- **Section**: 섹션 wrapper. `id`, `py-24 md:py-32`, `scroll-mt-16` 자동 적용. `children` + optional `label`
- **Heading**: `as` prop으로 태그 선택 (`h1`/`h2`/`h3`), 디자인 시스템 스케일 자동 적용
- **Badge**: 기술 스택, 상태 라벨용 칩. `bg-tint` + `text-text` 또는 `text-text-muted`. 무채색만
- **StatusDot**: 작은 도트 (2-3px, `bg-text`). 옵션 prop으로 펄스 애니메이션. "진행 중" 표시에 사용
- **Navbar**: sticky top-0, 스크롤 시 배경 페이드인. 왼쪽에 브랜드 텍스트 `jiyoung.dev` (weight 500, monospace 느낌 살짝, 클릭 시 `#hero`로 스크롤). 오른쪽에 섹션 앵커 링크(Projects / Now / Contact) + ThemeToggle. **브랜드로 이니셜(`BJ` 등)이나 풀네임(`방지영`) 사용 금지** — Hero의 이름과 중복되어 같은 텍스트가 두 번 노출되는 것을 막기 위함
- **ProjectCard**: 메인의 카드. 클릭 시 `<Link href={`/projects/${slug}`}>` 사용. Hover 시 `border-strong`
- **ProjectDetail**: 프로젝트 상세 본문. 모달과 풀페이지에서 공유
- **ProjectModal**: ProjectDetail을 감싸는 모달 컨테이너. framer-motion 페이드/스케일, ESC + 백드롭 클릭 닫기, `router.back()` 사용
- **TroubleItem**: 문제 → 해결 → 결과 한 단위. 번호 + 제목 + 세 블록
- **WeekLog**: Now 섹션의 주차별 카드. props로 `week` (number), `items` (string[]) 받음

---

## 5. 데이터 구조

`data/projects.ts`:
```ts
export type ProjectStatus = 'ongoing' | 'completed'

export type Trouble = {
  title: string
  problem: string
  solution: string
  result?: string
}

export type Project = {
  slug: string
  title: string
  subtitle: string
  period: string
  status: ProjectStatus
  role: string
  responsibility?: string
  techStack: string[]
  troubles: Trouble[]
  links?: {
    deploy?: string
    github?: string
  }
}

export const projects: Project[] = [
  // §4의 데이터를 그대로 객체로 옮기기
]

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug)
```

`data/skills.ts`:
```ts
export type SkillCategory = {
  label: string
  items: string[]
}

export const skills: SkillCategory[] = [
  { label: 'Core', items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS'] },
  { label: 'Framework', items: ['React', 'Next.js', 'React Native'] },
  { label: 'State / Form', items: ['Tanstack Query', 'React Hook Form', 'zod', 'Redux'] },
  { label: 'Styling', items: ['Tailwind CSS', 'Styled Components'] },
  { label: 'Quality', items: ['Jest', 'MSW'] },
  { label: 'Tools', items: ['Git', 'Notion', 'Figma'] },
]
```

`data/experience.ts`: §3.5 내용을 객체로 (회사명, 기간, 역할, 성과 배열).

`data/now.ts`:
```ts
export type WeeklyLog = {
  week: number
  items: string[]
  // 옵션: 주차 시작일이 정해지면 추가 (예: '2026.05.06')
  date?: string
}

export type CurrentRole = {
  company: string
  startDate: string   // '2026.05'
  endDate?: string    // 종료 시점 (인턴 종료되면 추가)
  ongoing: boolean
  weeks: WeeklyLog[]
}

export const now: CurrentRole = {
  company: 'Orinu',
  startDate: '2026.05',
  ongoing: true,
  weeks: [
    {
      week: 1,
      items: [
        'GitHub setting',
        'DBeaver 연결',
        'Docker setting',
        'WSL installation',
      ],
    },
    // 향후 Week 2, Week 3 ... 추가
  ],
}
```


---

## 6. 참고 자료

- Pretendard: https://github.com/orioncactus/pretendard
- Next.js Intercepting Routes: https://nextjs.org/docs/app/building-your-application/routing/intercepting-routes
- Next.js Parallel Routes: https://nextjs.org/docs/app/building-your-application/routing/parallel-routes
- Framer Motion: https://www.framer.com/motion/
- next-themes: https://github.com/pacocoursey/next-themes

---

