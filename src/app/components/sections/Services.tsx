// ═══════════════════════════════════════════════════════════════════════════
// Services — 8 premium service cards
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Megaphone, PenTool, BarChart3, Search, LayoutGrid, Zap } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SectionEyebrow } from "@/app/components/ui-custom/SharedComponents";
import { G, BG, BD, GR, heading, goldText, fadeUp } from "@/app/lib/tokens";

const FALLBACK_SERVICES = [
  { icon: Megaphone, title: "Social Media Management", desc: "End-to-end content creation, community management, and growth strategies for Instagram and TikTok.", color: "#E1306C" },
  { icon: BarChart3, title: "Performance Marketing", desc: "High-ROI campaigns across Meta Ads, Google Ads, and TikTok Ads focused on CPA reduction.", color: "#1877F2" },
  { icon: PenTool, title: "Brand Identity", desc: "Memorable logos, brand guidelines, and visual systems that make your business stand out.", color: G },
  { icon: Search, title: "SEO Optimization", desc: "Data-driven organic search strategies to dominate Google rankings for high-intent keywords.", color: "#EA4335" },
  { icon: LayoutGrid, title: "Web Design & UI/UX", desc: "Conversion-optimized landing pages and websites engineered to turn visitors into leads.", color: "#0EA5E9" },
  { icon: Zap, title: "Marketing Automation", desc: "Email sequences and CRM integrations to nurture leads and close sales automatically.", color: "#F59E0B" },
];

export default function ServicesSection() {
  const { data: dbServices } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const res = await fetch('/api/services');
      if (!res.ok) return null;
      return res.json();
    }
  });

  const services = (dbServices && dbServices.length > 0) ? dbServices : FALLBACK_SERVICES;

  return (
    <section id="services" aria-label="Services" style={{ padding: "140px 60px", background: BG }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: 72 }}>
          <SectionEyebrow>What We Do</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)", marginBottom: 20 }}>
            Services Built for <span style={goldText}>Real Results</span>
          </h2>
          <p style={{ fontSize: 18, color: GR, maxWidth: 560, margin: "0 auto" }}>
            Core capabilities designed to turn your marketing spend into compounding business growth.
          </p>
        </motion.div>

        <div className="services-grid" style={{ 
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 
        }}>
          {services.map((s: any, i: number) => (
            <motion.div key={s.title} {...fadeUp(i * 0.06)}>
              <ServiceCard item={s} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          #services { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
}

function ServiceCard({ item }: { item: any }) {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon || Zap;
  const color = item.color || "#6366f1";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 20, padding: "28px 24px", height: "100%",
        display: "flex", flexDirection: "column",
        background: hovered ? `${color}08` : "rgba(255,255,255,0.03)",
        backdropFilter: "blur(20px)",
        border: hovered ? `1px solid ${color}30` : `1px solid ${BD}`,
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? `0 24px 60px ${color}10` : "none",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        cursor: "default", position: "relative", overflow: "hidden",
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: hovered ? `linear-gradient(90deg, transparent, ${color}, transparent)` : "transparent",
        transition: "background 0.3s",
      }} />

      <div style={{
        width: 48, height: 48, borderRadius: 14, marginBottom: 18, flexShrink: 0,
        background: `${color}12`, border: `1px solid ${color}20`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={20} color={color} />
      </div>
      </div>

      <div style={{
        display: "flex", alignItems: "center", gap: 6,
        color: hovered ? color : GR, fontSize: 14, fontWeight: 600,
        transition: "color 0.2s",
      }}>
        Learn More <ArrowRight size={14} />
      </div>
    </div>
  );
}
