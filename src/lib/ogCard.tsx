import { ImageResponse } from "next/og";

export const OG_ALT = "Kunal Kishore — Full Stack Developer";
export const OG_SIZE = {
  width: 1200,
  height: 630,
};
export const OG_CONTENT_TYPE = "image/png";

export function createPortfolioOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(59, 130, 246, 0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.12), transparent 45%)",
          color: "#f4f4f5",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "1px solid #242429",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontFamily: "serif",
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            kunal.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid #27272a",
              backgroundColor: "#111114",
              borderRadius: 999,
              padding: "10px 20px",
              fontSize: 18,
              color: "#a1a1aa",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#10b981",
              }}
            />
            <span>Full Stack Developer</span>
          </div>
        </div>

        {/* Center Hero */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#71717a",
            }}
          >
            KUNAL KISHORE
          </div>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.06,
              fontFamily: "serif",
              letterSpacing: "-0.025em",
              color: "#fafafa",
              maxWidth: 960,
            }}
          >
            Building resilient web systems &amp; thoughtful digital products.
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "#a1a1aa",
              maxWidth: 820,
            }}
          >
            Scalable full-stack web applications with clean interfaces and solid
            backend architecture.
          </div>
        </div>

        {/* Bottom Featured Stack & Projects */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #242429",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["WorkNear", "MoodLogs", "GovGuide Bihar"].map((proj) => (
              <div
                key={proj}
                style={{
                  border: "1px solid #27272a",
                  backgroundColor: "#111114",
                  borderRadius: 999,
                  padding: "8px 18px",
                  fontSize: 18,
                  color: "#e4e4e7",
                }}
              >
                {proj}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: 18,
              color: "#71717a",
            }}
          >
            github.com/Kunal225-tech
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
