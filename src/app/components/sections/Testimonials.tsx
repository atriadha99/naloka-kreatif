// ═══════════════════════════════════════════════════════════════════════════
// Testimonials — Glassmorphism cards with carousel
// ═══════════════════════════════════════════════════════════════════════════
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SectionEyebrow } from "@/app/components/ui-custom/SharedComponents";
import { G, BG, SURF2, BD, GR, heading, goldText, fadeUp, glass } from "@/app/lib/tokens";

const FALLBACK_TESTIMONIALS = [
  { name: "Dian Sastrowardoyo", company: "Lumina Beauty", initial: "D", rating: 5, text: "Naloka didn't just run our ads; they completely repositioned our brand in a crowded market. Our online sales doubled within the first quarter of working together.", photo: "https://i.pravatar.cc/150?img=47" },
  { name: "Kevin Sanjaya", company: "TechGear Indonesia", initial: "K", rating: 5, text: "The most analytical creative agency we've ever hired. Their ability to blend stunning visuals with hard data has dropped our CPA by 40% while scaling our spend.", photo: "https://i.pravatar.cc/150?img=11" },
  { name: "Rina Gunawan", company: "Archipelago Resorts", initial: "R", rating: 5, text: "From website redesign to full-funnel social media strategy, Naloka has been instrumental in our recovery and growth. True partners in every sense.", photo: "https://i.pravatar.cc/150?img=43" },
];

export default function TestimonialsSection() {
  const { data: dbTestimonials } = useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => {
      const res = await fetch('/api/testimonials');
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    }
  });

  const testimonials = (dbTestimonials && dbTestimonials.length > 0) ? dbTestimonials : FALLBACK_TESTIMONIALS;
  const [active, setActive] = useState(0);

  const handleNext = () => setActive(p => (p + 1) % testimonials.length);
  const handlePrev = () => setActive(p => (p - 1 + testimonials.length) % testimonials.length);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <section aria-label="Testimonials" style={{ padding: "140px 60px", background: BG, overflow: "hidden" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <motion.div {...fadeUp(0)} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 24 }}>
          <div>
            <SectionEyebrow>Testimonials</SectionEyebrow>
            <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)" }}>
              What Our Clients <span style={goldText}>Say</span>
            </h2>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={handlePrev} aria-label="Previous testimonial" style={{
              width: 48, height: 48, borderRadius: 12,
              background: "rgba(255,255,255,0.04)", border: `1px solid ${BD}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "#fff",
              transition: "all 0.2s",
            }}><ChevronLeft size={18} /></button>
            <button onClick={handleNext} aria-label="Next testimonial" style={{
              width: 48, height: 48, borderRadius: 12,
              background: `linear-gradient(135deg, ${G}, #D4961A)`, border: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "#090909",
              transition: "all 0.2s",
            }}><ChevronRight size={18} /></button>
          </div>
        </motion.div>

        <div style={{ ...glass, borderRadius: 32, padding: "60px 40px" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
                {[...Array(testimonials[active].rating || 5)].map((_, i) => (
                  <Star key={i} size={18} fill={G} color={G} />
                ))}
              </div>
              <p style={{ fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: 1.5, color: "#fff", fontWeight: 500, fontStyle: "italic", marginBottom: 32 }}>
                "{testimonials[active].text || testimonials[active].quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                {testimonials[active].photo ? (
                  <img src={testimonials[active].photo} alt={testimonials[active].name} style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }} />
                ) : (
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: SURF2, display: "flex", alignItems: "center", justifyContent: "center", color: G, fontSize: 20, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {testimonials[active].name.charAt(0)}
                  </div>
                )}
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{testimonials[active].name}</div>
                  <div style={{ fontSize: 14, color: GR }}>{testimonials[active].company}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 40 }}>
          {testimonials.map((_: any, i: number) => (
            <button key={i} onClick={() => setActive(i)} aria-label={`Go to slide ${i + 1}`} style={{
              width: active === i ? 24 : 8, height: 8, borderRadius: 4,
              background: active === i ? G : "rgba(255,255,255,0.15)",
              border: "none", cursor: "pointer", padding: 0,
              transition: "all 0.3s ease",
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}
