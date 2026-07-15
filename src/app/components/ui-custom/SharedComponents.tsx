// ═══════════════════════════════════════════════════════════════════════════
// Shared Micro-Components: Badge, Eyebrow, Buttons, Cards
// ═══════════════════════════════════════════════════════════════════════════
import { useState, useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { G, G_DARK, BD, GR, heading, goldText } from "@/app/lib/tokens";

// ─── Badge ─────────────────────────────────────────────────────────────────
export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "7px 18px", borderRadius: 999,
      border: "1px solid rgba(200,165,77,0.3)",
      background: "rgba(200,165,77,0.08)",
      color: G, fontSize: 13, fontWeight: 600, letterSpacing: "0.06em",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: G, display: "inline-block", flexShrink: 0, animation: "pulse-glow 2s ease-in-out infinite" }} />
      {children}
    </span>
  );
}

// ─── Section Eyebrow ───────────────────────────────────────────────────────
export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", color: G,
      textTransform: "uppercase", marginBottom: 18,
    }}>
      {children}
    </div>
  );
}

// ─── Gold Button (Primary CTA) ────────────────────────────────────────────
export function GoldButton({ children, full, onClick, href }: {
  children: React.ReactNode; full?: boolean; onClick?: () => void; href?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const style: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "15px 30px", borderRadius: 14,
    background: `linear-gradient(135deg, ${G} 0%, ${G_DARK} 100%)`,
    color: "#090909", fontWeight: 700, fontSize: 15,
    border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif",
    width: full ? "100%" : undefined, justifyContent: full ? "center" : undefined,
    boxShadow: hovered ? "0 0 60px rgba(200,165,77,0.45)" : "0 0 30px rgba(200,165,77,0.15)",
    transform: hovered ? "translateY(-2px)" : "translateY(0)",
    transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
    textDecoration: "none",
  };

  const props = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style,
  };

  if (href) {
    return <a href={href} {...props}>{children}</a>;
  }
  return <button onClick={onClick} {...props}>{children}</button>;
}

// ─── Ghost Button (Secondary CTA) ─────────────────────────────────────────
export function GhostButton({ children, href, onClick }: {
  children: React.ReactNode; href?: string; onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const style: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "15px 30px", borderRadius: 14,
    background: hovered ? "rgba(200,165,77,0.07)" : "transparent",
    color: "#fff", fontWeight: 500, fontSize: 15,
    border: hovered ? "1px solid rgba(200,165,77,0.35)" : `1px solid ${BD}`,
    cursor: "pointer", fontFamily: "'Inter', sans-serif",
    transition: "all 0.3s ease", textDecoration: "none",
  };

  const props = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style,
  };

  if (href) return <a href={href} {...props}>{children}</a>;
  return <button onClick={onClick} {...props}>{children}</button>;
}

// ─── Animated Counter ──────────────────────────────────────────────────────
export function useCounter(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - elapsed, 3);
      setCount(Math.floor(ease * end));
      if (elapsed < 1) frame = requestAnimationFrame(tick);
      else setCount(end);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, end, duration]);

  return { count, ref };
}

export function AnimatedCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(end);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{ ...heading, fontSize: "clamp(44px, 4vw, 64px)", ...goldText, lineHeight: 1 }}>
        {count >= 1000000 ? `${(count / 1000000).toFixed(1)}M` : count.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: 15, color: GR, marginTop: 12, fontWeight: 500 }}>{label}</div>
    </div>
  );
}
