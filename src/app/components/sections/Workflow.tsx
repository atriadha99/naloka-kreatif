// ═══════════════════════════════════════════════════════════════════════════
// Workflow — Interactive 8-step timeline
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion } from "motion/react";
import {
  Search, FileText, Layers, Palette,
  Megaphone, Zap, BarChart2, TrendingUp,
} from "lucide-react";
import { SectionEyebrow } from "@/app/components/ui-custom/SharedComponents";
import { G, SURF, BD, GR, heading, goldText, fadeUp } from "@/app/lib/tokens";

const WORKFLOW = [
  { icon: Search, num: "01", title: "Discovery", desc: "Deep dive into your business, market, audience, and competitive landscape to uncover opportunities." },
  { icon: FileText, num: "02", title: "Research", desc: "Keyword research, audience segmentation, trend mapping, and benchmark analysis for data-driven decisions." },
  { icon: Layers, num: "03", title: "Planning", desc: "Campaign architecture, channel strategy, creative direction, and budget allocation planning." },
  { icon: Palette, num: "04", title: "Production", desc: "Creative assets — copy, visuals, video, landing pages — all crafted for maximum performance." },
  { icon: Megaphone, num: "05", title: "Campaign", desc: "Precision launch across all targeted channels with full tracking, attribution, and monitoring." },
  { icon: Zap, num: "06", title: "Optimization", desc: "Continuous A/B testing, bid management, audience refinement, and creative iteration." },
  { icon: BarChart2, num: "07", title: "Reporting", desc: "Transparent dashboards, weekly summaries, and strategic reviews with actionable insights." },
  { icon: TrendingUp, num: "08", title: "Scale", desc: "Double down on winners, cut losers, expand to new channels, and scale aggressively." },
];

export default function WorkflowSection() {
  return (
    <section aria-label="Workflow" style={{ padding: "140px 60px", background: SURF, overflow: "hidden" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: 80 }}>
          <SectionEyebrow>How We Work</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)" }}>
            Our <span style={goldText}>Proven Process</span>
          </h2>
        </motion.div>

        {/* Desktop: Horizontal timeline */}
        <div className="workflow-desktop" style={{ position: "relative" }}>
          {/* Connecting line */}
          <div style={{
            position: "absolute", top: 28, left: "6%", right: "6%", height: 2,
            background: `linear-gradient(90deg, ${G}40, ${G}, ${G}40)`,
            zIndex: 0,
          }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 12, position: "relative", zIndex: 1 }}>
            {WORKFLOW.map(({ icon: Icon, num, title, desc }, i) => (
              <motion.div key={title} {...fadeUp(i * 0.06)}>
                <WorkflowStep icon={Icon} num={num} title={title} desc={desc} isLast={i === 7} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical timeline */}
        <div className="workflow-mobile" style={{ display: "none", position: "relative", paddingLeft: 32 }}>
          <div style={{
            position: "absolute", left: 14, top: 0, bottom: 0, width: 2,
            background: `linear-gradient(to bottom, ${G}, ${G}20)`,
          }} />
          {WORKFLOW.map(({ icon: Icon, num, title, desc }, i) => (
            <motion.div key={title} {...fadeUp(i * 0.06)} style={{ marginBottom: 32, position: "relative" }}>
              <div style={{
                position: "absolute", left: -32, top: 4, width: 12, height: 12,
                borderRadius: "50%", background: G, border: `3px solid ${SURF}`,
              }} />
              <div style={{ fontSize: 11, fontWeight: 800, color: G, letterSpacing: "0.12em", marginBottom: 6 }}>{num}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <Icon size={16} color={G} />
                <h4 style={{ ...heading, fontSize: 16, fontWeight: 700 }}>{title}</h4>
              </div>
              <p style={{ fontSize: 13, color: GR, lineHeight: 1.6 }}>{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .workflow-desktop { display: none !important; }
          .workflow-mobile { display: block !important; }
        }
      `}</style>
    </section>
  );
}

function WorkflowStep({ icon: Icon, num, title, desc, isLast }: {
  icon: React.ElementType; num: string; title: string; desc: string; isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ textAlign: "center", cursor: "default" }}
    >
      {/* Node */}
      <div style={{
        width: 56, height: 56, borderRadius: 16, margin: "0 auto 16px",
        background: hovered ? "rgba(200,165,77,0.18)" : "rgba(200,165,77,0.08)",
        border: hovered ? "1px solid rgba(200,165,77,0.4)" : "1px solid rgba(200,165,77,0.15)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.3s ease",
        transform: hovered ? "scale(1.1)" : "scale(1)",
        boxShadow: hovered ? "0 0 30px rgba(200,165,77,0.2)" : "none",
      }}>
        <Icon size={20} color={G} />
      </div>

      <div style={{ fontSize: 11, fontWeight: 800, color: G, letterSpacing: "0.12em", marginBottom: 6 }}>{num}</div>
      <h4 style={{ ...heading, fontSize: 14, marginBottom: 8, fontWeight: 700 }}>{title}</h4>
      <p style={{ fontSize: 12, color: GR, lineHeight: 1.55 }}>{desc}</p>
    </div>
  );
}
