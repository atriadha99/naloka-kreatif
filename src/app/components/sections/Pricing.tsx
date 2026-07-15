// ═══════════════════════════════════════════════════════════════════════════
// Pricing — 5 luxury cards (no prices displayed)
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion } from "motion/react";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { SectionEyebrow, GoldButton } from "@/app/components/ui-custom/SharedComponents";
import { G, SURF, BD, GR, heading, goldText, fadeUp, glass } from "@/app/lib/tokens";

const PLANS = [
  {
    name: "Starter", suitable: "Early-stage startups & small businesses establishing their first digital presence.",
    services: ["Social Media Management (2 platforms)", "Content Calendar Planning", "Monthly Analytics Report", "Basic Brand Guidelines"],
    deliverables: ["12 posts/month", "2 story series/week", "Monthly performance deck"],
    timeline: "Monthly rolling", featured: false,
  },
  {
    name: "Growth", suitable: "Growing companies scaling their reach, engagement, and lead generation pipeline.",
    services: ["Social Media Management (3 platforms)", "Meta Ads Management", "Content Strategy & Production", "Bi-weekly Performance Review"],
    deliverables: ["20 posts/month", "Meta Ads management", "Bi-weekly optimization calls"],
    timeline: "3-month minimum", featured: false,
  },
  {
    name: "Business", suitable: "Established brands seeking aggressive multi-channel growth and market dominance.",
    services: ["Full Social Media Management", "Meta & Google Ads", "Content Strategy & Production", "Branding Support", "Dedicated Account Manager"],
    deliverables: ["Unlimited posts", "Multi-platform ads", "Weekly calls + live dashboard"],
    timeline: "3-month minimum", featured: false,
  },
  {
    name: "Enterprise", suitable: "Large organizations with complex, omnichannel marketing requirements.",
    services: ["Full-Service Marketing Partnership", "Custom Multi-Channel Ad Strategy", "Complete Brand Identity System", "24/7 Priority Support", "Crisis Management Protocol"],
    deliverables: ["Bespoke SLA & KPIs", "Custom reporting suite", "Dedicated team of 5+"],
    timeline: "6-month partnership", featured: true,
  },
  {
    name: "Custom Solution", suitable: "Unique requirements? We'll build a bespoke package tailored to your exact needs and goals.",
    services: ["Fully Customizable Services", "Pick & Choose Capabilities", "Flexible Scope & Scale", "Custom Team Composition"],
    deliverables: ["Tailored deliverables", "Custom cadence", "Flexible engagement"],
    timeline: "Flexible", featured: false, isCustom: true,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" aria-label="Pricing" style={{ padding: "140px 60px", background: SURF }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: 72 }}>
          <SectionEyebrow>Pricing</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)", marginBottom: 20 }}>
            Invest in Your <span style={goldText}>Growth</span>
          </h2>
          <p style={{ fontSize: 18, color: GR, maxWidth: 560, margin: "0 auto" }}>
            All plans are custom-scoped. Request a proposal and we'll tailor pricing to your goals and budget.
          </p>
        </motion.div>

        <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
          {PLANS.map((plan, i) => (
            <motion.div key={plan.name} {...fadeUp(i * 0.07)} style={{ display: "flex" }}>
              <PricingCard plan={plan} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1200px) {
          .pricing-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 800px) {
          .pricing-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .pricing-grid { grid-template-columns: 1fr !important; }
          #pricing { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
}

function PricingCard({ plan }: { plan: typeof PLANS[0] }) {
  const [hovered, setHovered] = useState(false);
  const isEnterprise = plan.featured;
  const isCustom = (plan as any).isCustom;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 20, padding: "28px 22px", width: "100%",
        display: "flex", flexDirection: "column",
        background: isEnterprise ? "rgba(200,165,77,0.07)" : isCustom ? "rgba(200,165,77,0.04)" : "rgba(255,255,255,0.03)",
        backdropFilter: "blur(20px)",
        border: isEnterprise ? "1px solid rgba(200,165,77,0.4)" : `1px solid ${BD}`,
        boxShadow: isEnterprise ? "0 0 80px rgba(200,165,77,0.08)" : "none",
        position: "relative", overflow: "hidden",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Enterprise glow */}
      {isEnterprise && (
        <>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, transparent, ${G}, transparent)`,
          }} />
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, transparent, ${G}40, transparent)`,
          }} />
          <div style={{
            position: "absolute", top: 16, right: 16,
            padding: "4px 14px", borderRadius: 999,
            background: `linear-gradient(135deg, ${G}, #D4961A)`,
            color: "#090909", fontSize: 11, fontWeight: 800, letterSpacing: "0.04em",
          }}>POPULAR</div>
        </>
      )}

      {isCustom && (
        <div style={{
          position: "absolute", top: 16, right: 16,
          padding: "4px 14px", borderRadius: 999,
          background: "rgba(200,165,77,0.15)", border: "1px solid rgba(200,165,77,0.3)",
          color: G, fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", gap: 4,
        }}>⭐ CUSTOM</div>
      )}

      <div style={{ ...heading, fontSize: 22, color: isEnterprise ? G : "#fff", marginBottom: 8, fontWeight: 700 }}>
        {plan.name}
      </div>
      <div style={{ fontSize: 13, color: GR, lineHeight: 1.6, marginBottom: 24, minHeight: 60 }}>{plan.suitable}</div>

      {/* Timeline */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 20,
        padding: "5px 12px", borderRadius: 8,
        background: "rgba(200,165,77,0.06)", border: "1px solid rgba(200,165,77,0.1)",
        fontSize: 12, color: G, fontWeight: 600,
      }}>
        {plan.timeline}
      </div>

      {/* Services */}
      <div style={{ borderTop: `1px solid ${BD}`, paddingTop: 18, marginBottom: 18 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: G, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Services</div>
        {plan.services.map(s => (
          <div key={s} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
            <Check size={12} color={G} style={{ marginTop: 3, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: GR, lineHeight: 1.5 }}>{s}</span>
          </div>
        ))}
      </div>

      {/* Deliverables */}
      <div style={{ borderTop: `1px solid ${BD}`, paddingTop: 18, marginBottom: 24, flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Deliverables</div>
        {plan.deliverables.map(d => (
          <div key={d} style={{ fontSize: 12, color: GR, marginBottom: 7, display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span style={{ color: G, flexShrink: 0, fontSize: 14, lineHeight: 1 }}>→</span>
            <span style={{ lineHeight: 1.5 }}>{d}</span>
          </div>
        ))}
      </div>

      <GoldButton full={isEnterprise} href="#contact">
        {isEnterprise ? "Request Custom Proposal" : "Request Proposal"}
      </GoldButton>
    </div>
  );
}
