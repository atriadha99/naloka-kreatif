// ═══════════════════════════════════════════════════════════════════════════
// FloatingCTA — Sticky bottom-right consultation button
// ═══════════════════════════════════════════════════════════════════════════
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";
import { G } from "@/app/lib/tokens";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-label="Book a consultation"
          style={{
            position: "fixed", bottom: 28, right: 28, zIndex: 90,
            width: hovered ? "auto" : 56, height: 56, borderRadius: hovered ? 16 : 28,
            background: "linear-gradient(135deg, #C8A54D 0%, #D4961A 100%)",
            color: "#090909", fontWeight: 700, fontSize: 14,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: hovered ? "0 22px" : 0,
            boxShadow: "0 8px 32px rgba(200,165,77,0.35)",
            cursor: "pointer", textDecoration: "none",
            transition: "width 0.3s ease, border-radius 0.3s ease, padding 0.3s ease",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <MessageCircle size={20} />
          {hovered && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              style={{ whiteSpace: "nowrap", overflow: "hidden" }}
            >
              Book Consultation
            </motion.span>
          )}
        </motion.a>
      )}
    </AnimatePresence>
  );
}
