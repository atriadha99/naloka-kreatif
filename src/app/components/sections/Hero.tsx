// ═══════════════════════════════════════════════════════════════════════════
// Hero Section — Cinematic hero with particles, dashboard, and counters
// ═══════════════════════════════════════════════════════════════════════════
import { motion } from "motion/react";
import { ArrowRight, Target, BarChart2 } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import ParticleCanvas from "@/app/components/ui-custom/ParticleCanvas";
import { Badge, GoldButton, GhostButton, useCounter } from "@/app/components/ui-custom/SharedComponents";
import { G, BG, BD, GR, SURF2, heading, goldText, fadeUp, glass } from "@/app/lib/tokens";

const revenueData = [
  { m: "Jan", v: 38 }, { m: "Feb", v: 52 }, { m: "Mar", v: 47 },
  { m: "Apr", v: 68 }, { m: "May", v: 81 }, { m: "Jun", v: 94 },
  { m: "Jul", v: 118 },
];

function HeroCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(end);
  return (
    <div ref={ref}>
      <div style={{ ...heading, fontSize: "clamp(32px, 3vw, 40px)", color: G }}>{count}{suffix}</div>
      <div style={{ fontSize: 13, color: GR, marginTop: 4 }}>{label}</div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" aria-label="Hero" style={{
      minHeight: "100vh", position: "relative", overflow: "hidden",
      display: "flex", alignItems: "center",
      padding: "120px 60px 80px",
      background: BG,
    }}>
      {/* Particle background */}
      <ParticleCanvas />

      {/* Ambient glow orbs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", top: "0%", left: "10%", width: 800, height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,165,77,0.08) 0%, transparent 70%)",
          filter: "blur(60px)", pointerEvents: "none", zIndex: 0,
        }}
      />
      <motion.div
        animate={{ scale: [1.05, 1, 1.05], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{
          position: "absolute", bottom: "0%", right: "0%", width: 600, height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,165,77,0.06) 0%, transparent 70%)",
          filter: "blur(50px)", pointerEvents: "none", zIndex: 0,
        }}
      />

      {/* Grid line background */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, opacity: 0.02,
        backgroundImage: `linear-gradient(rgba(200,165,77,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,165,77,0.3) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
      }} />

      <div className="hero-grid" style={{ maxWidth: 1320, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", position: "relative", zIndex: 2 }}>
        {/* Left copy */}
        <div>
          <motion.div {...fadeUp(0)}>
            <Badge>Sales Optimization Agency</Badge>
          </motion.div>

          <motion.h1 {...fadeUp(0.1)} style={{ ...heading, fontSize: "clamp(44px, 5vw, 76px)", marginTop: 28, marginBottom: 24 }}>
            Grow Smarter.<br />
            Scale Faster.<br />
            <span style={goldText}>Optimize Your Brand.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} style={{ fontSize: 18, color: GR, lineHeight: 1.75, maxWidth: 500, marginBottom: 40 }}>
            Naloka Kreatif helps businesses transform digital presence into measurable growth through branding, advertising, and performance marketing.
          </motion.p>

          <motion.div {...fadeUp(0.3)} style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <GoldButton href="#contact"><span>Book Free Consultation</span> <ArrowRight size={16} /></GoldButton>
            <GhostButton href="#portfolio">View Our Works</GhostButton>
          </motion.div>

          <motion.div {...fadeUp(0.4)} style={{
            display: "flex", gap: 48, marginTop: 56,
            paddingTop: 40, borderTop: `1px solid ${BD}`,
            flexWrap: "wrap",
          }}>
            <HeroCounter end={120} suffix="+" label="Projects Completed" />
            <HeroCounter end={50} suffix="+" label="Happy Clients" />
            <HeroCounter end={98} suffix="%" label="Client Satisfaction" />
          </motion.div>
        </div>

        {/* Right: Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hero-dashboard"
          style={{ position: "relative", paddingRight: 50, paddingBottom: 30 }}
        >
          {/* Main chart card */}
          <div style={{ ...glass, borderRadius: 24, padding: 28, position: "relative", zIndex: 2 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 13, color: GR, marginBottom: 6 }}>Revenue Growth YTD</div>
                <div style={{ ...heading, fontSize: 34, color: "#fff" }}>+247%</div>
              </div>
              <div style={{
                padding: "6px 14px", borderRadius: 8,
                background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.2)",
                color: "#22C55E", fontSize: 13, fontWeight: 700,
              }}>↑ +12.4%</div>
            </div>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart data={revenueData} margin={{ left: -20, right: 0, top: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={G} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={G} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: GR, fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: SURF2, border: `1px solid ${BD}`, borderRadius: 8, color: "#fff", fontSize: 12 }}
                  cursor={{ stroke: G, strokeWidth: 1, strokeDasharray: "4 4" }}
                />
                <Area type="monotone" dataKey="v" stroke={G} strokeWidth={2} fill="url(#heroGrad)" dot={false} activeDot={{ r: 4, fill: G, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>

            {/* Mini stats row */}
            <div style={{ display: "flex", gap: 0, marginTop: 20, paddingTop: 20, borderTop: `1px solid ${BD}` }}>
              {([["12.4K", "Clicks", "#22C55E"], ["3.2x", "ROAS", G], ["89.2K", "Reach", "#7C6DDC"]] as const).map(([val, label, color]) => (
                <div key={label} style={{ flex: 1, textAlign: "center", borderRight: label !== "Reach" ? `1px solid ${BD}` : "none" }}>
                  <div style={{ ...heading, fontSize: 20, color }}>{val}</div>
                  <div style={{ fontSize: 11, color: GR, marginTop: 3 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating: Meta Ads card */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ ...glass, borderRadius: 16, padding: "18px 20px", position: "absolute", top: -28, right: -10, minWidth: 190, zIndex: 3 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                background: "linear-gradient(135deg, #1877F2, #0a52cc)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Target size={14} color="#fff" />
              </div>
              <span style={{ fontSize: 13, color: "#fff", fontWeight: 600 }}>Meta Ads</span>
            </div>
            <div style={{ ...heading, fontSize: 24, color: "#fff" }}>3.2x</div>
            <div style={{ fontSize: 11, color: GR, marginTop: 3 }}>ROAS this month</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 10 }}>
              <div style={{ flex: 1, height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
                <div style={{ height: "100%", width: "72%", background: "linear-gradient(90deg,#1877F2,#0a52cc)", borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 10, color: GR }}>72%</span>
            </div>
          </motion.div>

          {/* Floating: Google Ads card */}
          <motion.div
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ ...glass, borderRadius: 16, padding: "18px 20px", position: "absolute", bottom: -10, left: -30, minWidth: 185, zIndex: 3 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                background: "linear-gradient(135deg, #EA4335, #FBBC05)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <BarChart2 size={14} color="#fff" />
              </div>
              <span style={{ fontSize: 13, color: "#fff", fontWeight: 600 }}>Google Ads</span>
            </div>
            <div style={{ ...heading, fontSize: 24, color: "#fff" }}>12.4K</div>
            <div style={{ fontSize: 11, color: GR, marginTop: 3 }}>Clicks this week</div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 4, marginTop: 10,
              padding: "3px 8px", borderRadius: 6,
              background: "rgba(34,197,94,0.1)", color: "#22C55E", fontSize: 11, fontWeight: 600,
            }}>↑ +8.3% vs last week</div>
          </motion.div>

          {/* Floating: Social reach card */}
          <motion.div
            animate={{ y: [-6, 3, -6] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            style={{ ...glass, borderRadius: 16, padding: "16px 18px", position: "absolute", bottom: 80, right: -15, minWidth: 160, zIndex: 3 }}
          >
            <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>
              {["#E1306C", "#833AB4", "#405DE6"].map(c => (
                <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
              ))}
              <span style={{ fontSize: 11, color: GR, marginLeft: 4 }}>Social</span>
            </div>
            <div style={{ ...heading, fontSize: 22, color: "#fff" }}>89.2K</div>
            <div style={{ fontSize: 11, color: GR, marginTop: 3 }}>Organic Reach</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          .hero-dashboard { display: none !important; }
          #home { padding: 120px 32px 80px !important; }
        }
        @media (max-width: 768px) {
          #home { padding: 100px 20px 60px !important; }
        }
      `}</style>
    </section>
  );
}
