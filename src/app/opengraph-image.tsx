import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Aashutosh Goutam — ML & Software Developer";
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
          backgroundColor: "#121212",
          color: "#EDEBE6",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* Subtle top-left blue glow */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            left: "-80px",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(18,18,18,0) 70%)",
          }}
        />
        {/* Subtle bottom-right orange glow */}
        <div
          style={{
            position: "absolute",
            bottom: "-140px",
            right: "-80px",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(249,115,22,0.2) 0%, rgba(18,18,18,0) 70%)",
          }}
        />

        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #3b82f6 0%, #f97316 100%)",
              }}
            />
            <span
              style={{
                fontSize: "22px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#a1a1aa",
              }}
            >
              ML / DATA SCIENCE / SOFTWARE
            </span>
          </div>
        </div>

        {/* Center Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: "84px",
              fontWeight: 700,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#EDEBE6",
            }}
          >
            AASHUTOSH GOUTAM
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 500,
              color: "#d4d4d8",
            }}
          >
            I build AI that answers from real data.
          </div>
        </div>

        {/* Bottom Accent Bar & Projects Summary */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            zIndex: 1,
          }}
        >
          <span style={{ fontSize: "20px", color: "#a1a1aa" }}>
            Kora · Kaggle Mentor AI · AquaMind AI · Sign Language Recognition
          </span>
          <div
            style={{
              width: "120px",
              height: "4px",
              borderRadius: "9999px",
              background: "linear-gradient(90deg, #3b82f6 0%, #f97316 100%)",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
