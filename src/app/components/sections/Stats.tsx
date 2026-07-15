// ═══════════════════════════════════════════════════════════════════════════
// Statistics — Animated number counters
// ═══════════════════════════════════════════════════════════════════════════
import { motion } from "motion/react";
import { SectionEyebrow, AnimatedCounter } from "@/app/components/ui-custom/SharedComponents";
import { G, SURF, BD, heading, goldText, fadeUp } from "@/app/lib/tokens";

export default function StatsSection() {
  return (
    <section aria-label="Statistics" style={{
      padding: "120px 60px",
      background: SURF, borderTop: `1px solid ${BD}`, borderBottom: `1px solid ${BD}`,
      position: "relative", overflow: "hidden",
    }}>
      {/* Subtle ambient glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(200,165,77,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1320, margin: "0 auto", position: "relative" }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: 80 }}>
          <SectionEyebrow>By The Numbers</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)" }}>
            Results That <span style={goldText}>Speak for Themselves</span>
          </h2>
        </motion.div>

        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 32 }}>
          <AnimatedCounter end={150} suffix="+" label="Projects Completed" />
          <AnimatedCounter end={12} suffix="B+" label="Revenue Generated" />
          <AnimatedCounter end={1500000} suffix="+" label="Campaign Reach" />
          <AnimatedCounter end={25000} suffix="+" label="Leads Generated" />
          <AnimatedCounter end={50} suffix="+" label="Satisfied Clients" />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 40px 20px !important; }
        }
        @media (max-width: 600px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
