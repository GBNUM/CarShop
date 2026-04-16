import { useState, useEffect, useRef } from "react";

/* ── THEME ─────────────────────────────────────────────── */
const T = {
  bg: "#0A0A0A",
  surface: "#141414",
  border: "#1E1E1E",
  overlay: "rgba(255,255,255,0.04)",
  textPrimary: "#F5F0EB",
  textMuted: "#8A8680",
  accent: "#C9A96E",
  accentLight: "#E8C87A",
};

const STATS = [
  { value: "124+", label: "Vehicles in Stock" },
  { value: "18", label: "Premium Brands" },
  { value: "2,400", label: "Happy Clients" },
  { value: "12", label: "Years of Excellence" },
];

export function HomePage() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 3500);
    return () => clearInterval(id);
  }, []);

  const words = ["Precision.", "Power.", "Prestige."];
  const word = words[tick % words.length];

  return (
    <section
      style={{
        position: "relative",
        minHeight: "92vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 64px",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage: `
          linear-gradient(rgba(201,169,110,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,169,110,0.03) 1px, transparent 1px)
        `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: "10%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Large ghost text */}
      <p
        style={{
          position: "absolute",
          right: "-20px",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(120px,18vw,260px)",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: "700",
          color: "rgba(201,169,110,0.04)",
          letterSpacing: "-0.04em",
          lineHeight: 1,
          userSelect: "none",
          zIndex: 0,
          whiteSpace: "nowrap",
        }}
      >
        Deals
      </p>

      <div style={{ position: "relative", zIndex: 1, maxWidth: "680px" }}>
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              height: "1px",
              width: "48px",
              background: `linear-gradient(90deg,${T.accent},transparent)`,
            }}
          />
          <span
            style={{
              color: T.accent,
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontFamily: "Georgia, serif",
            }}
          >
            Premium Automotive
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(48px,6vw,88px)",
            fontWeight: "600",
            color: T.textPrimary,
            margin: "0 0 8px",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Drive with
        </h1>
        <h1
          key={word}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(48px,6vw,88px)",
            fontWeight: "600",
            margin: "0 0 32px",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            background: `linear-gradient(135deg,${T.accent},${T.accentLight})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "fadeWord 0.6s ease",
          }}
        >
          {word}
        </h1>

        <p
          style={{
            color: T.textMuted,
            fontSize: "17px",
            lineHeight: 1.7,
            marginBottom: "48px",
            maxWidth: "480px",
          }}
        >
          Select from the world's most exceptional automobiles. Each vehicle
          hand-picked for performance, elegance, and legacy.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <button
            style={{
              padding: "14px 36px",
              borderRadius: "4px",
              background: `linear-gradient(135deg,${T.accent},${T.accentLight})`,
              border: "none",
              cursor: "pointer",
              color: T.bg,
              fontSize: "13px",
              fontWeight: "600",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "opacity 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = "0.88";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "1";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Browse Collection
          </button>
          <button
            style={{
              padding: "14px 36px",
              borderRadius: "4px",
              background: "transparent",
              border: `1px solid ${T.border}`,
              cursor: "pointer",
              color: T.textMuted,
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = T.accent;
              e.currentTarget.style.color = T.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = T.border;
              e.currentTarget.style.color = T.textMuted;
            }}
          >
            Book a Test Drive
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          position: "absolute",
          bottom: "0",
          left: "0",
          right: "0",
          borderTop: `1px solid ${T.border}`,
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          background: `rgba(10,10,10,0.8)`,
          backdropFilter: "blur(12px)",
          zIndex: 1,
        }}
      >
        {STATS.map((s, i) => (
          <div
            key={s.label}
            style={{
              padding: "20px 32px",
              borderRight: i < 3 ? `1px solid ${T.border}` : "none",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "28px",
                fontWeight: "600",
                color: T.accent,
                margin: "0 0 2px",
                letterSpacing: "-0.02em",
              }}
            >
              {s.value}
            </p>
            <p
              style={{
                color: T.textMuted,
                fontSize: "11px",
                margin: 0,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <style>{`@keyframes fadeWord { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </section>
  );
}
