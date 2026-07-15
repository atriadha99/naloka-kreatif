// ═══════════════════════════════════════════════════════════════════════════
// FAQ — Animated accordion
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { SectionEyebrow } from "@/app/components/ui-custom/SharedComponents";
import { G, BG, BD, GR, heading, goldText, fadeUp } from "@/app/lib/tokens";

const FAQS = [
  { q: "How long before I see results from your campaigns?", a: "Most clients see initial traction within 30–45 days. Significant ROI improvements typically emerge between months 2–4, as we refine targeting and creative based on real performance data." },
  { q: "Do you work with businesses outside of Indonesia?", a: "Yes. While our primary market is Indonesia, we serve Southeast Asian businesses and international brands targeting Indonesian consumers. Our team operates in both Bahasa Indonesia and English." },
  { q: "What makes Naloka different from other digital agencies?", a: "We're a sales optimization agency first, creative agency second. Every decision we make is tied to revenue impact. We don't just make things look good — we make them convert and scale." },
  { q: "What's the minimum engagement to get started?", a: "We typically recommend a 3-month engagement to build strategy, launch, and show meaningful results. Specific project arrangements are possible for branding or one-time campaign work." },
  { q: "Can you manage both branding and performance marketing?", a: "Absolutely. In fact, the synergy between brand equity and paid performance is our core strength. Strong brand creative dramatically improves ad performance and reduces cost-per-acquisition." },
  { q: "How do you report on campaign performance?", a: "Clients receive a real-time dashboard, weekly performance summaries, and detailed monthly strategy reviews. Full transparency is non-negotiable — no vanity metrics, only business-relevant KPIs." },
  { q: "Do you offer a free consultation?", a: "Yes! We offer a complimentary 30-minute strategy call where we assess your current marketing, identify opportunities, and outline a preliminary growth roadmap — no obligations." },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-label="FAQ" style={{ padding: "140px 60px", background: BG }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: 72 }}>
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)" }}>
            Frequently Asked <span style={goldText}>Questions</span>
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {FAQS.map((faq, i) => (
            <motion.div key={i} {...fadeUp(i * 0.04)}>
              <div style={{
                background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)",
                borderRadius: 16, overflow: "hidden",
                border: open === i ? "1px solid rgba(200,165,77,0.25)" : `1px solid ${BD}`,
                transition: "border-color 0.3s",
              }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                  style={{
                    width: "100%", padding: "22px 28px",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", textAlign: "left",
                  }}
                >
                  <span style={{ fontSize: 16, fontWeight: 600, color: open === i ? G : "#fff", transition: "color 0.2s", lineHeight: 1.4, paddingRight: 16 }}>
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ flexShrink: 0 }}
                  >
                    <ChevronDown size={18} color={open === i ? G : GR} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ padding: "0 28px 24px", fontSize: 15, color: GR, lineHeight: 1.75 }}>
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section[aria-label="FAQ"] { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
}
