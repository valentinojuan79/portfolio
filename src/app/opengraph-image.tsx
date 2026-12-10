import { ImageResponse } from "next/og";

export const alt = "Valentino Juan — Full-Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#f4f1ea",
          padding: "56px 64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Subtle ambient warm-vermilion radial corner glow */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-80px",
            width: "540px",
            height: "540px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(255,59,29,0.22) 0%, rgba(255,59,29,0.04) 48%, rgba(10,10,10,0) 75%)",
          }}
        />

        {/* Swiss architectural outer frame */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            left: "24px",
            right: "24px",
            bottom: "24px",
            border: "1px solid rgba(244, 241, 234, 0.12)",
            display: "flex",
          }}
        />

        {/* Top Editorial Meta Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(244, 241, 234, 0.12)",
            paddingBottom: "22px",
            fontFamily: "monospace",
            fontSize: "18px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#ff3b1d",
              }}
            />
            <span style={{ color: "#f4f1ea" }}>
              VALENTINOJUAN.MY.ID // PORTFOLIO 2026
            </span>
          </div>

          <span style={{ color: "#8c8982", fontSize: "16px" }}>
            AVAILABLE FOR WORK
          </span>
        </div>

        {/* Center Monumental Wordmark */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            paddingTop: "12px",
            paddingBottom: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "136px",
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#f4f1ea",
              textTransform: "uppercase",
            }}
          >
            VALENTINO JUAN
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              marginTop: "28px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "3px",
                backgroundColor: "#ff3b1d",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                color: "#b8b4ab",
                letterSpacing: "-0.01em",
              }}
            >
              Building fast, sharp web apps from UI to database.
            </span>
          </div>
        </div>

        {/* Bottom Metadata Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 241, 234, 0.14)",
            paddingTop: "22px",
            fontFamily: "monospace",
            fontSize: "17px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#f4f1ea" }}>
            FULL-STACK SOFTWARE ENGINEER — YOGYAKARTA, ID
          </span>
          <span style={{ color: "#8c8982" }}>EST. 2026</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
