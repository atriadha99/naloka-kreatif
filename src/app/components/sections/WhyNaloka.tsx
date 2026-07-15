// ═══════════════════════════════════════════════════════════════════════════
// WhyNaloka — Animated feature cards
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion } from "motion/react";
import {
  BarChart2, Lightbulb, Briefcase, TrendingUp,
  FileText, Zap, Users, Handshake,
} from "lucide-react";
import { SectionEyebrow } from "@/app/components/ui-custom/SharedComponents";
import { G, SURF, BD, GR, heading, goldText, fadeUp } from "@/app/lib/tokens";

const FEATURES = [
  { icon: BarChart2, title: "Data Driven", desc: "Every campaign decision backed by real analytics, A/B tests, and performance data — never guesswork." },
  { icon: Lightbulb, title: "Creative Strategy", desc: "Bold ideas that cut through noise. We merge creative vision with strategic thinking for maximum impact." },
  { icon: Briefcase, title: "Business Mindset", desc: "We think like business owners. Every strategy is built around ROI, revenue, and sustainable growth." },
  { icon: TrendingUp, title: "ROI Focus", desc: "Vanity metrics don't pay bills. We optimize for conversions, ROAS, and metrics that matter to your bottom line." },
  { icon: FileText, title: "Transparent Reporting", desc: "Real-time dashboards, weekly updates, and monthly strategy reviews. Full visibility, always." },
  { icon: Zap, title: "Fast Execution", desc: "From strategy to launch in days, not months. We move fast without sacrificing quality." },
  { icon: Users, title: "Dedicated Team", desc: "A specialized team assigned to your brand — designers, strategists, and ads specialists working in sync." },
  { icon: Handshake, title: "Long-Term Partnership", desc: "We're not a vendor, we're your growth partner. 92% client retention rate speaks for itself." },
];

export default function WhyNalokaSection() {
  return (
    <section aria-label="Why Naloka" style={{ padding: "140px 60px", background: SURF }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: 72 }}>
          <SectionEyebrow>Why Naloka</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)", marginBottom: 20 }}>
            What Makes Us <span style={goldText}>Different</span>
          </h2>
          <p style={{ fontSize: 18, color: GR, maxWidth: 560, margin: "0 auto" }}>
            Eight principles that define how we work, think, and deliver results for every client.
          </p>
        </motion.div>

        <div className="why-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} {...fadeUp(i * 0.06)}>
              <FeatureCard icon={Icon} title={title} desc={desc} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: React.ElementType; title: string; desc: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 20, padding: "28px 24px", height: "100%",
        background: hovered ? "rgba(200,165,77,0.06)" : "rgba(255,255,255,0.03)",
        backdropFilter: "blur(20px)",
        border: hovered ? "1px solid rgba(200,165,77,0.25)" : `1px solid ${BD}`,
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 24px 60px rgba(0,0,0,0.3), 0 0 40px rgba(200,165,77,0.06)" : "none",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        cursor: "default", position: "relative", overflow: "hidden",
      }}
    >
      {/* Glow accent top */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: hovered ? `linear-gradient(90deg, transparent, ${G}, transparent)` : "transparent",
        transition: "background 0.3s",
      }} />
      <div style={{
        width: 48, height: 48, borderRadius: 14, marginBottom: 18,
        background: hovered ? "rgba(200,165,77,0.18)" : "rgba(200,165,77,0.08)",
        border: "1px solid rgba(200,165,77,0.15)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "background 0.3s",
      }}>
        <Icon size={20} color={G} />
      </div>
      <h3 style={{ ...heading, fontSize: 17, marginBottom: 10, fontWeight: 700 }}>{title}</h3>
      <p style={{ fontSize: 14, color: GR, lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}
