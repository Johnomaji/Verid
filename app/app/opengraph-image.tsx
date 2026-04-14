import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "VeridLayer — Trust Infrastructure for Real-World Collateral";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0A1628",
          display: "flex",
          flexDirection: "column",
          padding: "72px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top-right glow blob */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -180,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "radial-gradient(circle, #00E5A022 0%, transparent 70%)",
          }}
        />
        {/* Bottom-left glow blob */}
        <div
          style={{
            position: "absolute",
            bottom: -120,
            left: -80,
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "radial-gradient(circle, #F5A62318 0%, transparent 70%)",
          }}
        />

        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 52 }}>
          <div
            style={{
              width: 46,
              height: 46,
              border: "2px solid #00E5A0",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(0,229,160,0.06)",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 48 48" fill="none">
              <path d="M10 33L24 10L38 33" stroke="#00E5A0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="14" y1="25" x2="34" y2="25" stroke="#00E5A0" strokeWidth="2" opacity="0.4"/>
              <circle cx="24" cy="17" r="2.5" fill="#00E5A0"/>
            </svg>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ color: "#FAFAFA", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" }}>
              Verid
            </span>
            <span style={{ color: "#00E5A0", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" }}>
              Layer
            </span>
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            color: "#FAFAFA",
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            maxWidth: 820,
            marginBottom: 22,
          }}
        >
          {"Trust Infrastructure for "}
          <span style={{ color: "#00E5A0" }}>Real-World</span>
          {" Collateral"}
        </div>

        {/* Subtitle */}
        <div
          style={{
            color: "rgba(250,250,250,0.45)",
            fontSize: 22,
            lineHeight: 1.6,
            maxWidth: 640,
            marginBottom: "auto",
          }}
        >
          Physical verification → compliant receipts → institutional liquidity on Solana.
        </div>

        {/* Stats strip */}
        <div
          style={{
            display: "flex",
            gap: 0,
            paddingTop: 32,
            borderTop: "1px solid rgba(250,250,250,0.07)",
            marginTop: 36,
          }}
        >
          {[
            { value: "$100B+", label: "Financing gap" },
            { value: "3",      label: "Protocol layers" },
            { value: "0.4s",   label: "Solana finality" },
            { value: "RWA",    label: "Colosseum Frontier" },
          ].map((stat, i) => (
            <div
              key={stat.value}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
                paddingRight: 52,
                borderRight: i < 3 ? "1px solid rgba(250,250,250,0.07)" : "none",
                paddingLeft: i > 0 ? 52 : 0,
              }}
            >
              <div style={{ color: "#00E5A0", fontSize: 30, fontWeight: 700, lineHeight: 1 }}>
                {stat.value}
              </div>
              <div style={{ color: "rgba(250,250,250,0.3)", fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
