import { ImageResponse } from "next/og";

// next/og + satori: Latin-only to avoid bundling the Korean Noto subset.
// The Korean copy lives in <meta description> for crawlers.
export const alt = "Bang Jiyoung — Frontend Developer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          // Spec §2 (rev) — paper/ink palette + pink CTA accent.
          background: "#ececf2",
          color: "#0e0e12",
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            letterSpacing: "0.25em",
            color: "#9799a6",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              display: "flex",
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#62e6c2",
            }}
          />
          <span>Portfolio</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: 128,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            Bang Jiyoung
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: 32,
              color: "#0e0e12",
            }}
          >
            <span
              style={{
                padding: "6px 18px",
                borderRadius: 999,
                background: "#f39fb8",
                color: "#0e0e12",
                fontSize: 22,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Frontend Dev
            </span>
            <span style={{ color: "#9799a6" }}>jiyoung.dev</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#9799a6",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>jiyoung990602@gmail.com</span>
          <span>github.com/ziyoungsRoom</span>
        </div>
      </div>
    ),
    size,
  );
}
