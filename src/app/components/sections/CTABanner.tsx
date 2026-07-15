// ═══════════════════════════════════════════════════════════════════════════
// CTA Banner — Premium conversion section
// ═══════════════════════════════════════════════════════════════════════════
import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { GoldButton, GhostButton } from "@/app/components/ui-custom/SharedComponents";
import { G, BD, heading, goldText, fadeUp } from "@/app/lib/tokens";

export default function CTABannerSection() {
  return (
    <section aria-label="Call to action" style={{
      padding: "120px 60px",
      background: "#0C0C0C",
      position: "relative", overflow: "hidden",
      borderTop: `1px solid ${BD}`, borderBottom: `1px solid ${BD}`,
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
        width: 800, height: 400, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(200,165,77,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Gold accent lines */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${G}30, transparent)`,
      }} />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${G}20, transparent)`,
      }} />

      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div {...fadeUp(0)}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", color: G, textTransform: "uppercase", marginBottom: 20 }}>
            Let's Talk Growth
          </div>
        </motion.div>

        <motion.h2 {...fadeUp(0.1)} style={{
          ...heading, fontSize: "clamp(36px, 4vw, 56px)", marginBottom: 20,
        }}>
          Ready to <span style={goldText}>Grow Your Business?</span>
        </motion.h2>

        <motion.p {...fadeUp(0.2)} style={{ fontSize: 18, color: "#A9A9A9", lineHeight: 1.7, marginBottom: 40, maxWidth: 520, margin: "0 auto 40px" }}>
          Let's discuss your next project. Book a free strategy call and discover how Naloka Kreatif can accelerate your growth.
        </motion.p>

        <motion.div {...fadeUp(0.3)} style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <GoldButton href="#contact">
            <span>Book Consultation</span> <ArrowRight size={16} />
          </GoldButton>
          <GhostButton href="https://wa.me/6285111340426">
            <MessageCircle size={16} /> <span>WhatsApp Us</span>
          </GhostButton>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section[aria-label="Call to action"] { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
}
