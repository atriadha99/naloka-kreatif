// ═══════════════════════════════════════════════════════════════════════════
// Footer — Large premium footer
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { Instagram, Mail, MessageCircle, Phone, Send, Linkedin, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { G, BD, GR } from "@/app/lib/tokens";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  const mutation = useMutation({
    mutationFn: (newEmail: string) => {
      return fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newEmail })
      }).then(res => res.json());
    },
    onSuccess: () => setSubbed(true)
  });

  return (
    <footer role="contentinfo" style={{ background: "#070707", borderTop: `1px solid ${BD}`, padding: "80px 60px 40px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.6fr", gap: 60, marginBottom: 64, alignItems: "flex-start" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <img src="/logo.png" alt="Naloka Kreatif Logo" style={{ height: 48, objectFit: "contain" }} />
            </div>
            <p style={{ fontSize: 15, color: GR, lineHeight: 1.72, maxWidth: 300, marginBottom: 28 }}>
              Sales Optimization Agency helping Indonesian businesses grow faster through branding, content, and performance marketing.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { icon: Instagram, href: "https://instagram.com/naloka.kreatif", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "mailto:hello@naloka.id", label: "Email" },
                { icon: MessageCircle, href: "https://wa.me/6285111340426", label: "WhatsApp" },
                { icon: Phone, href: "tel:+6285111340426", label: "Phone" },
              ].map(({ icon: Icon, href, label }) => (
                <FooterSocial key={label} icon={Icon} href={href} label={label} />
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 22 }}>Navigation</div>
            {["Home", "About", "Services", "Portfolio", "Pricing", "Contact"].map(link => (
              <FooterLink key={link} href={`#${link.toLowerCase()}`}>{link}</FooterLink>
            ))}
          </div>

          {/* Services */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 22 }}>Services</div>
            {["Social Media", "Brand Strategy", "Performance Ads", "Content Production", "Web Development", "SEO Optimization"].map(s => (
              <FooterLink key={s} href="#services">{s}</FooterLink>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 22 }}>Newsletter</div>
            <p style={{ fontSize: 15, color: GR, lineHeight: 1.65, marginBottom: 20 }}>
              Marketing insights, campaign tips, and growth strategies — delivered monthly.
            </p>
            {subbed ? (
              <div style={{
                padding: "14px 18px", borderRadius: 12,
                background: "rgba(200,165,77,0.1)", border: "1px solid rgba(200,165,77,0.25)",
                color: G, fontSize: 14, fontWeight: 600,
              }}>✓ You're subscribed!</div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); if(email) mutation.mutate(email); }} style={{ display: "flex", gap: 8 }}>
                <input
                  type="email" placeholder="your@email.com" value={email} required
                  onChange={e => setEmail(e.target.value)}
                  aria-label="Email for newsletter"
                  style={{
                    flex: 1, padding: "12px 16px", borderRadius: 10,
                    background: "rgba(255,255,255,0.04)", border: `1px solid ${BD}`,
                    color: "#fff", fontSize: 14, fontFamily: "'Inter', sans-serif", outline: "none",
                    minWidth: 0, transition: "border-color 0.2s",
                  }}
                  onFocus={e => (e.target as HTMLInputElement).style.borderColor = "rgba(200,165,77,0.4)"}
                  onBlur={e => (e.target as HTMLInputElement).style.borderColor = BD}
                />
                <button type="submit" disabled={mutation.isPending} aria-label="Subscribe" style={{
                  padding: "12px 14px", borderRadius: 10, flexShrink: 0,
                  background: `linear-gradient(135deg, ${G}, #D4961A)`,
                  border: "none", cursor: mutation.isPending ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "box-shadow 0.3s",
                  opacity: mutation.isPending ? 0.7 : 1
                }}
                  onMouseEnter={e => { if(!mutation.isPending) (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(200,165,77,0.3)"; }}
                  onMouseLeave={e => { if(!mutation.isPending) (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
                >
                  {mutation.isPending ? <Loader2 size={16} color="#090909" className="animate-spin" /> : <Send size={16} color="#090909" />}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: 32, borderTop: `1px solid ${BD}`,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16,
        }}>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.25)" }}>
            © 2026 Naloka Kreatif. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 28 }}>
            {["Privacy Policy", "Terms of Service"].map(l => (
              <a key={l} href="#" style={{ fontSize: 14, color: "rgba(255,255,255,0.25)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.25)"}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 40px !important; }
          footer[role="contentinfo"] { padding: 60px 20px 32px !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

function FooterLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a href={href}
      style={{
        display: "block", marginBottom: 12, fontSize: 15,
        color: GR, textDecoration: "none", transition: "color 0.2s, transform 0.2s",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#fff"; (e.currentTarget as HTMLElement).style.transform = "translateX(4px)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = GR; (e.currentTarget as HTMLElement).style.transform = "translateX(0)"; }}
    >{children}</a>
  );
}

function FooterSocial({ icon: Icon, href, label }: { icon: React.ElementType; href: string; label: string }) {
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      style={{
        width: 38, height: 38, borderRadius: 10, cursor: "pointer",
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${BD}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.2s", textDecoration: "none",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(200,165,77,0.1)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,165,77,0.3)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; (e.currentTarget as HTMLElement).style.borderColor = BD; }}
    >
      <Icon size={16} color={GR} />
    </a>
  );
}
