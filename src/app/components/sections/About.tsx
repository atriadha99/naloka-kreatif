// ═══════════════════════════════════════════════════════════════════════════
// About Section — Story, Mission, Vision, Team, Timeline
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionEyebrow, GoldButton } from "@/app/components/ui-custom/SharedComponents";
import { G, BG, BD, GR, heading, goldText, fadeUp, glass } from "@/app/lib/tokens";

const TEAM = [
  { name: "Ahmad Rizki", role: "Founder & CEO", initial: "A", color: G },
  { name: "Sari Dewi", role: "Creative Director", initial: "S", color: "#7C6DDC" },
  { name: "Budi Santoso", role: "Ads Specialist", initial: "B", color: "#22C55E" },
  { name: "Anisa Rahman", role: "Content Lead", initial: "N", color: "#F59E0B" },
];

const TIMELINE = [
  { year: "April 2026", title: "Founded", desc: "Naloka Kreatif founded in Bandung with a vision to transform digital marketing." },
  { year: "Q3 2026", title: "Launch Phase", desc: "Securing early partnerships and establishing our core digital framework." },
  { year: "Q4 2026", title: "Expansion", desc: "Scaling operations and bringing comprehensive sales optimization to growing brands." },
  { year: "2027", title: "Future Growth", desc: "On track to become a leading strategic marketing partner across Indonesia." },
];

export default function AboutSection() {
  return (
    <section id="about" aria-label="About" style={{ padding: "140px 60px", background: BG }}>
      <div className="about-grid" style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "center" }}>
        {/* Left: Visual panel */}
        <motion.div {...fadeUp(0)} style={{ position: "relative" }}>
          <div style={{
            borderRadius: 24, border: `1px solid ${BD}`, overflow: "hidden",
            background: "#181818", position: "relative",
          }}>
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(200,165,77,0.04) 0%, transparent 60%)",
              pointerEvents: "none",
            }} />
            <div style={{ padding: "32px 32px 8px" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: G, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 24 }}>
                The Naloka Team
              </div>
              <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                {TEAM.map(m => (
                  <div key={m.name} style={{ ...glass, borderRadius: 16, padding: "16px 18px", transition: "transform 0.3s, border-color 0.3s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.borderColor = `${m.color}40`; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 12, marginBottom: 12,
                      background: `${m.color}1A`, border: `2px solid ${m.color}35`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 20, color: m.color,
                    }}>{m.initial}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: GR }}>{m.role}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Performance bars */}
            <div style={{ margin: "0 32px 32px", ...glass, borderRadius: 16, padding: "20px 22px" }}>
              <div style={{ fontSize: 12, color: GR, marginBottom: 16 }}>Agency Performance Metrics</div>
              {([["Client Satisfaction", 98, "#22C55E"], ["Campaign Success Rate", 94, G], ["Client Retention", 92, "#7C6DDC"]] as const).map(([label, pct, color]) => (
                <div key={label} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 7 }}>
                    <span style={{ color: GR }}>{label}</span>
                    <span style={{ color, fontWeight: 700 }}>{pct}%</span>
                  </div>
                  <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: "100%", borderRadius: 2, background: `linear-gradient(90deg, ${color}, ${color}99)` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Founded badge */}
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: "absolute", bottom: -18, right: -18, ...glass, borderRadius: 16, padding: "14px 22px" }}
          >
            <div style={{ ...heading, fontSize: 32, color: G }}>2026</div>
            <div style={{ fontSize: 12, color: GR }}>Year Founded</div>
          </motion.div>
        </motion.div>

        {/* Right: Story */}
        <motion.div {...fadeUp(0.15)}>
          <SectionEyebrow>About Naloka Kreatif</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)", marginBottom: 24 }}>
            We Turn Marketing Into <span style={goldText}>Measurable Growth</span>
          </h2>
          <p style={{ fontSize: 17, color: GR, lineHeight: 1.78, marginBottom: 20 }}>
            Founded in April 2026, Naloka Kreatif was born from a simple belief: every business deserves a marketing partner who genuinely cares about their bottom line. We blend data-driven strategy with bold creative execution.
          </p>
          <p style={{ fontSize: 17, color: GR, lineHeight: 1.78, marginBottom: 40 }}>
            Today, we serve 50+ clients across Indonesia — from early-stage startups to established enterprises — helping them build iconic brands and run high-performance campaigns that actually convert.
          </p>

          {/* Vision & Mission cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
            {[
              { label: "Vision", text: "To become Southeast Asia's most trusted sales optimization partner by 2027." },
              { label: "Mission", text: "Empowering brands with world-class strategy, creative, and performance marketing." },
            ].map(({ label, text }) => (
              <div key={label} style={{ ...glass, borderRadius: 16, padding: "20px 22px", borderLeft: `3px solid ${G}` }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: G, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
                <div style={{ fontSize: 15, color: GR, lineHeight: 1.65 }}>{text}</div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: G, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Our Journey</div>
            <div style={{ position: "relative", paddingLeft: 24 }}>
              <div style={{ position: "absolute", left: 5, top: 6, bottom: 6, width: 2, background: `linear-gradient(to bottom, ${G}, rgba(200,165,77,0.1))` }} />
              {TIMELINE.map((t, i) => (
                <motion.div key={t.year} {...fadeUp(i * 0.1)} style={{ marginBottom: 20, position: "relative" }}>
                  <div style={{
                    position: "absolute", left: -24, top: 4, width: 12, height: 12,
                    borderRadius: "50%", background: i === TIMELINE.length - 1 ? G : "rgba(200,165,77,0.3)",
                    border: `2px solid ${G}`,
                  }} />
                  <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                    <span style={{ ...heading, fontSize: 14, color: G, minWidth: 40 }}>{t.year}</span>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 3 }}>{t.title}</div>
                      <div style={{ fontSize: 13, color: GR, lineHeight: 1.6 }}>{t.desc}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <GoldButton href="#contact">Meet Our Team <ArrowRight size={16} /></GoldButton>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          #about { padding: 100px 32px !important; }
        }
        @media (max-width: 768px) {
          #about { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
}
