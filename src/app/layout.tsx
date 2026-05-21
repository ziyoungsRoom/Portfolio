import type { Metadata } from "next";
import {
  Archivo,
  Archivo_Black,
  Space_Mono,
  Noto_Sans_KR,
} from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

// Spec §2 (rev) — Google Fonts via next/font.
// Each font exposes a CSS variable that globals.css picks up inside @theme.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-archivo",
  display: "swap",
});
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});
const notoKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-kr",
  display: "swap",
});

// Set NEXT_PUBLIC_SITE_URL once the deploy URL is known (Vercel etc.);
// metadataBase makes generateMetadata / OG image URLs absolute.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const SITE_TITLE = "Bang Jiyoung · Portfolio";
const SITE_DESCRIPTION =
  "서비스와 팀에 애정을 가지고 몰입하는 프론트엔드 개발자 방지영의 포트폴리오.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_TITLE,
    template: "%s · Bang Jiyoung",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Bang Jiyoung Portfolio",
  authors: [{ name: "Bang Jiyoung" }],
  creator: "Bang Jiyoung",
  keywords: [
    "방지영",
    "Bang Jiyoung",
    "Frontend Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: SITE_TITLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = `${archivo.variable} ${archivoBlack.variable} ${spaceMono.variable} ${notoKR.variable}`;

  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`h-full ${fontVars}`}
    >
      <body className="min-h-full antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
