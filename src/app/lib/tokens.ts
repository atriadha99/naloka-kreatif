// ═══════════════════════════════════════════════════════════════════════════
// Naloka Kreatif — Design Tokens & Shared Utilities
// ═══════════════════════════════════════════════════════════════════════════
import type { CSSProperties } from "react";

// ─── Colors ────────────────────────────────────────────────────────────────
export const G = "#C8A54D";
export const G_LIGHT = "#F0D080";
export const G_DARK = "#D4961A";
export const BG = "#090909";
export const SURF = "#181818";
export const SURF2 = "#1C1C1C";
export const SECONDARY = "#111111";
export const BD = "rgba(255,255,255,0.08)";
export const GR = "#A9A9A9";
export const WHITE = "#FFFFFF";

// ─── Reusable Style Objects ────────────────────────────────────────────────
export const glass: CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: `1px solid ${BD}`,
};

export const glassStrong: CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(40px)",
  WebkitBackdropFilter: "blur(40px)",
  border: `1px solid rgba(255,255,255,0.1)`,
};

export const goldText: CSSProperties = {
  background: `linear-gradient(135deg, ${G} 0%, ${G_LIGHT} 50%, ${G} 100%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const heading: CSSProperties = {
  fontFamily: "'Space Grotesk', sans-serif",
  letterSpacing: "-0.03em",
  lineHeight: 1.08,
  color: WHITE,
  fontWeight: 800,
};

// ─── Animation Presets ─────────────────────────────────────────────────────
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

export const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

// ─── Section layout helpers ────────────────────────────────────────────────
export const sectionStyle = (bg: string, extraPadding?: string): CSSProperties => ({
  padding: extraPadding || "140px 60px",
  background: bg,
  position: "relative",
  overflow: "hidden",
});

export const containerStyle: CSSProperties = {
  maxWidth: 1320,
  margin: "0 auto",
  width: "100%",
  position: "relative",
};

export const sectionHeader: CSSProperties = {
  textAlign: "center" as const,
  marginBottom: 72,
};
