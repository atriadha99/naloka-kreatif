// ═══════════════════════════════════════════════════════════════════════════
// Portfolio — Filterable masonry-style layout
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SectionEyebrow } from "@/app/components/ui-custom/SharedComponents";
import { G, BG, SURF, BD, GR, heading, goldText, fadeUp } from "@/app/lib/tokens";

// Fallback static data if backend is empty
const FALLBACK_PORTFOLIO = [
  { title: "Zenith Coffee — Brand Identity System", industry: "F&B", category: "Branding", thumbnail: "linear-gradient(135deg, #2D1B00 0%, #7B3F00 50%, #2D1B00 100%)", result: "+340% brand recognition", description: "Complete visual identity overhaul including logo, packaging, and brand guidelines." },
  { title: "TechFlow — Meta Ads Overhaul", industry: "SaaS", category: "Advertising", thumbnail: "linear-gradient(135deg, #001B3D 0%, #003F8A 50%, #001B3D 100%)", result: "4.1x ROAS in 90 days", description: "Restructured Meta ad campaigns with new creative testing framework." },
  { title: "LuxHome — Instagram Growth", industry: "Real Estate", category: "Social Media", thumbnail: "linear-gradient(135deg, #1A0829 0%, #5B21B6 50%, #1A0829 100%)", result: "200K followers in 8 months", description: "Content strategy and community management driving qualified leads." },
  { title: "FreshMart — Google Shopping", industry: "Retail", category: "Advertising", thumbnail: "linear-gradient(135deg, #0D2B1A 0%, #065F46 50%, #0D2B1A 100%)", result: "6x ROAS on Shopping", description: "Google Shopping campaign optimization for 500+ SKU catalog." },
  { title: "Archipelago Travels — Website", industry: "Tourism", category: "Website", thumbnail: "linear-gradient(135deg, #0D1B2B 0%, #0E4F6F 50%, #0D1B2B 100%)", result: "+180% online bookings", description: "Premium booking website with conversion-optimized user flows." },
  { title: "NutriPlus — Content Strategy", industry: "Health", category: "Social Media", thumbnail: "linear-gradient(135deg, #1A0D0D 0%, #7F1D1D 50%, #1A0D0D 100%)", result: "3.2M impressions/month", description: "Data-driven content strategy across Instagram, TikTok, and LinkedIn." },
];

const TAGS = ["All", "Branding", "Advertising", "Social Media", "Website"];

export default function PortfolioSection() {
  const { data: dbPortfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: async () => {
      const res = await fetch('/api/portfolio');
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    }
  });

  const portfolio = (dbPortfolio && dbPortfolio.length > 0) ? dbPortfolio : FALLBACK_PORTFOLIO;

  const [active, setActive] = useState("All");
  const filtered = active === "All" ? portfolio : portfolio.filter((p: any) => p.category === active);

  return (
    <section id="portfolio" aria-label="Portfolio" style={{ padding: "140px 60px", background: BG }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: 52 }}>
          <SectionEyebrow>Our Work</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)", marginBottom: 20 }}>
            Case Studies & <span style={goldText}>Success Stories</span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 56, flexWrap: "wrap" }}>
          {TAGS.map(tag => (
            <button key={tag} onClick={() => setActive(tag)}
              aria-pressed={active === tag}
              style={{
                padding: "9px 22px", borderRadius: 999,
                background: active === tag ? `linear-gradient(135deg, ${G}, #D4961A)` : "rgba(255,255,255,0.04)",
                color: active === tag ? "#090909" : GR,
                border: active === tag ? "none" : `1px solid ${BD}`,
                fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "'Inter', sans-serif",
                transition: "all 0.25s ease",
              }}
            >{tag}</button>
          ))}
        </div>

        {/* Grid */}
        <div className="portfolio-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((item: any, i: number) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <PortfolioCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .portfolio-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
          #portfolio { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
}

function PortfolioCard({ item }: { item: any }) {
  const [hovered, setHovered] = useState(false);
  
  // Use thumbnail if it's a URL, otherwise use it as gradient, default to dark gradient
  const backgroundStyle = item.thumbnail?.startsWith('http') || item.thumbnail?.startsWith('/') 
    ? `url(${item.thumbnail}) center/cover no-repeat` 
    : item.thumbnail || "linear-gradient(135deg, #111 0%, #333 100%)";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 20, overflow: "hidden",
        border: hovered ? "1px solid rgba(200,165,77,0.3)" : `1px solid ${BD}`,
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 24px 60px rgba(0,0,0,0.5)" : "none",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)", cursor: "pointer",
      }}
    >
      {/* Gradient visual */}
      <div style={{
        height: 220, background: backgroundStyle, position: "relative",
        display: "flex", alignItems: "flex-end", padding: 22,
        backgroundSize: "200% 200%",
        animation: hovered ? "gradient-shift 3s ease infinite" : "none",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.6) 100%)",
        }} />

        {/* Floating decorative elements */}
        <div style={{
          position: "absolute", top: 20, right: 20,
          width: 60, height: 60, borderRadius: 16,
          background: "rgba(255,255,255,0.06)", backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: hovered ? 1 : 0, transition: "opacity 0.3s",
          fontSize: 24,
        }}>
          →
        </div>

        <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{
            padding: "5px 14px", borderRadius: 999,
            background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)",
            color: "#fff", fontSize: 12, fontWeight: 600,
          }}>{item.category || "Case Study"}</span>
          <span style={{
            padding: "5px 14px", borderRadius: 999,
            background: "rgba(200,165,77,0.2)", backdropFilter: "blur(8px)",
            color: G, fontSize: 12, fontWeight: 700,
          }}>{item.result}</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "22px 24px 24px", background: SURF }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: G, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>{item.client || item.industry || "Client"}</div>
        <h3 style={{ ...heading, fontSize: 17, marginBottom: 8, lineHeight: 1.35, fontWeight: 700 }}>{item.title}</h3>
        <p style={{ fontSize: 13, color: GR, lineHeight: 1.6, marginBottom: 16 }}>{item.description || item.desc}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: hovered ? G : GR, fontSize: 14, fontWeight: 600, transition: "color 0.2s" }}>
          View Case Study <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
}
