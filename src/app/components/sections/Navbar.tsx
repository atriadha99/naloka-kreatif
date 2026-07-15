// ═══════════════════════════════════════════════════════════════════════════
// Navbar — Sticky glass navigation with mobile menu
// ═══════════════════════════════════════════════════════════════════════════
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { G, BD, GR, G_DARK } from "@/app/lib/tokens";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          height: 72, display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 60px",
          background: scrolled ? "rgba(9,9,9,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? `1px solid ${BD}` : "1px solid transparent",
          transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Logo */}
        <a href="#home" aria-label="Naloka Kreatif — Home" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <img src="/logo.png" alt="Naloka Kreatif Logo" style={{ height: 38, objectFit: "contain" }} />
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="nav-desktop">
          {LINKS.map(({ label, href }) => (
            <NavLink key={label} href={href}>{label}</NavLink>
          ))}
        </div>

        {/* CTA */}
        <div className="nav-cta-desktop">
          <a href="#contact" style={{ textDecoration: "none" }}>
            <button style={{
              padding: "10px 24px", borderRadius: 10,
              background: `linear-gradient(135deg, ${G} 0%, ${G_DARK} 100%)`,
              color: "#090909", fontWeight: 700, fontSize: 14,
              border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif",
              boxShadow: "0 4px 20px rgba(200,165,77,0.2)",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 30px rgba(200,165,77,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(200,165,77,0.2)"; }}
            >Book Consultation</button>
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          style={{
            display: "none", background: "none", border: "none",
            color: "#fff", cursor: "pointer", padding: 8,
          }}
        >
          {mobileOpen
            ? <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>
            : <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          }
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed", top: 72, left: 0, right: 0, bottom: 0, zIndex: 99,
              background: "rgba(9,9,9,0.98)", backdropFilter: "blur(24px)",
              padding: "32px 32px", display: "flex", flexDirection: "column", gap: 24,
            }}
          >
            {LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{
                  fontSize: 22, fontWeight: 600, color: GR,
                  textDecoration: "none", fontFamily: "'Space Grotesk', sans-serif",
                  transition: "color 0.2s",
                }}
              >{label}</motion.a>
            ))}
            <a href="#contact" onClick={() => setMobileOpen(false)} style={{ marginTop: "auto", textDecoration: "none" }}>
              <button style={{
                width: "100%", padding: "16px", borderRadius: 14,
                background: `linear-gradient(135deg, ${G} 0%, ${G_DARK} 100%)`,
                color: "#090909", fontWeight: 700, fontSize: 16,
                border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif",
              }}>Book Consultation</button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 900px) {
          .nav-desktop, .nav-cta-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
          nav[role="navigation"] { padding: 0 20px !important; }
        }
      `}</style>
    </>
  );
}

function NavLink({ children, href }: { children: React.ReactNode; href: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontSize: 14, fontWeight: 500,
        color: hovered ? "#fff" : GR,
        textDecoration: "none", transition: "color 0.2s",
        position: "relative",
      }}
    >
      {children}
      <span style={{
        position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)",
        width: hovered ? "100%" : 0, height: 1.5,
        background: G, borderRadius: 1,
        transition: "width 0.25s ease",
      }} />
    </a>
  );
}
