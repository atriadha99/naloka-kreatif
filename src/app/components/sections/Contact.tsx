// ═══════════════════════════════════════════════════════════════════════════
// Contact — Interactive form + company info
// ═══════════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { motion } from "motion/react";
import { Check, Send, MessageCircle, Instagram, Mail, MapPin, Phone, Linkedin, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";
import { SectionEyebrow } from "@/app/components/ui-custom/SharedComponents";
import { G, SURF, SURF2, BD, GR, heading, goldText, fadeUp, glass } from "@/app/lib/tokens";

const CONTACTS = [
  { icon: MessageCircle, label: "WhatsApp", value: "+62 851-1134-0426", href: "https://wa.me/6285111340426" },
  { icon: Instagram, label: "Instagram", value: "@naloka.kreatif", href: "https://instagram.com/naloka.kreatif" },
  { icon: Linkedin, label: "LinkedIn", value: "Naloka Kreatif", href: "#" },
  { icon: Mail, label: "Email", value: "hello@naloka.id", href: "mailto:hello@naloka.id" },
  { icon: MapPin, label: "Office", value: "Bandung, Indonesia", href: "#" },
];

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().optional(),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  type: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters")
});
type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const mutation = useMutation({
    mutationFn: (newContact: ContactFormValues) => {
      return fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newContact, service: newContact.type })
      }).then(res => res.json());
    },
    onSuccess: () => {
      setSubmitted(true);
      reset();
    }
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "14px 18px", borderRadius: 12,
    background: "rgba(255,255,255,0.04)", border: `1px solid ${BD}`,
    color: "#fff", fontSize: 15, fontFamily: "'Inter', sans-serif", outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 12, fontWeight: 700, color: GR, marginBottom: 8,
    display: "block", letterSpacing: "0.06em", textTransform: "uppercase",
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = "rgba(200,165,77,0.45)";
    e.target.style.boxShadow = "0 0 20px rgba(200,165,77,0.08)";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = BD;
    e.target.style.boxShadow = "none";
  };

  return (
    <section id="contact" aria-label="Contact" style={{ padding: "140px 60px", background: SURF }}>
      <div className="contact-grid" style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 100, alignItems: "flex-start" }}>
        {/* Left */}
        <motion.div {...fadeUp(0)}>
          <SectionEyebrow>Contact Us</SectionEyebrow>
          <h2 style={{ ...heading, fontSize: "clamp(36px, 3.5vw, 48px)", marginBottom: 24, lineHeight: 1.1 }}>
            Let's Build Something <span style={goldText}>Remarkable</span>
          </h2>
          <p style={{ fontSize: 17, color: GR, lineHeight: 1.75, marginBottom: 48 }}>
            Ready to grow? Tell us about your business and we'll respond within 24 hours with a tailored strategy proposal.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 40 }}>
            {CONTACTS.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none", transition: "transform 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateX(4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateX(0)"; }}
              >
                <div style={{
                  width: 46, height: 46, borderRadius: 12, flexShrink: 0,
                  background: "rgba(200,165,77,0.08)", border: "1px solid rgba(200,165,77,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={18} color={G} />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: GR, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 15, color: "#fff", fontWeight: 500 }}>{value}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Business hours */}
          <div style={{ ...glass, borderRadius: 16, padding: "22px 24px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: G, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>Business Hours</div>
            <div style={{ fontSize: 14, color: GR, lineHeight: 1.8 }}>
              Monday – Friday: 09:00 – 18:00 WIB<br />
              Saturday: 10:00 – 14:00 WIB<br />
              <span style={{ color: "rgba(255,255,255,0.3)" }}>Sunday: Closed</span>
            </div>
          </div>

          {/* Map placeholder */}
          <div style={{
            ...glass, borderRadius: 16, marginTop: 20, padding: 0, overflow: "hidden", height: 160,
            background: "linear-gradient(135deg, rgba(200,165,77,0.04), rgba(255,255,255,0.02))",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ textAlign: "center" }}>
              <MapPin size={24} color={G} style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 13, color: GR }}>Bandung, Indonesia</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 4 }}>View on Google Maps →</div>
            </div>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div {...fadeUp(0.15)}>
          {submitted ? (
            <div style={{
              ...glass, borderRadius: 24, padding: 60,
              textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 20,
            }}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                style={{
                  width: 72, height: 72, borderRadius: "50%",
                  background: "rgba(200,165,77,0.15)", border: "2px solid rgba(200,165,77,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <Check size={32} color={G} />
              </motion.div>
              <h3 style={{ ...heading, fontSize: 28 }}>Message Sent!</h3>
              <p style={{ color: GR, fontSize: 16 }}>We'll get back to you within 24 hours with a tailored proposal.</p>
              <button onClick={() => setSubmitted(false)} style={{
                marginTop: 8, padding: "12px 28px", borderRadius: 10,
                background: "rgba(200,165,77,0.1)", border: "1px solid rgba(200,165,77,0.25)",
                color: G, fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "'Inter', sans-serif",
              }}>Send Another</button>
            </div>
          ) : (
            <div style={{ ...glass, borderRadius: 24, padding: 40 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 6, fontFamily: "'Space Grotesk', sans-serif" }}>Get Your Free Strategy Call</div>
              <div style={{ fontSize: 14, color: GR, marginBottom: 28 }}>Fill in the form and we'll reach out within 24 hours.</div>

              <form onSubmit={handleSubmit(onSubmit)}>

              <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                <div>
                  <label style={labelStyle} htmlFor="contact-name">Full Name</label>
                  <input id="contact-name" type="text" placeholder="Ahmad Rizki" style={{...inputStyle, borderColor: errors.name ? "#ef4444" : BD}}
                    {...register("name")} onFocus={handleFocus} onBlur={handleBlur}
                  />
                  {errors.name && <span style={{fontSize:12, color: "#ef4444", marginTop: 4, display:"block"}}>{errors.name.message}</span>}
                </div>
                <div>
                  <label style={labelStyle} htmlFor="contact-company">Company</label>
                  <input id="contact-company" type="text" placeholder="Your Company" style={inputStyle}
                    {...register("company")} onFocus={handleFocus} onBlur={handleBlur}
                  />
                </div>
              </div>
              <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                <div>
                  <label style={labelStyle} htmlFor="contact-email">Email</label>
                  <input id="contact-email" type="email" placeholder="hello@company.com" style={{...inputStyle, borderColor: errors.email ? "#ef4444" : BD}}
                    {...register("email")} onFocus={handleFocus} onBlur={handleBlur}
                  />
                  {errors.email && <span style={{fontSize:12, color: "#ef4444", marginTop: 4, display:"block"}}>{errors.email.message}</span>}
                </div>
                <div>
                  <label style={labelStyle} htmlFor="contact-phone">Phone</label>
                  <input id="contact-phone" type="tel" placeholder="+62 851-XXXX-XXXX" style={inputStyle}
                    {...register("phone")} onFocus={handleFocus} onBlur={handleBlur}
                  />
                </div>
              </div>
              <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                <div>
                  <label style={labelStyle} htmlFor="contact-type">Project Type</label>
                  <select id="contact-type" style={{ ...inputStyle, appearance: "none" }}
                    {...register("type")} onFocus={handleFocus} onBlur={handleBlur}
                  >
                    <option value="" style={{ background: SURF2 }}>Select type</option>
                    {["Social Media", "Meta Ads", "Google Ads", "Branding", "Content Strategy", "Website Development", "SEO", "Full Package"].map(o => (
                      <option key={o} value={o} style={{ background: SURF2 }}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle} htmlFor="contact-budget">Monthly Budget</label>
                  <select id="contact-budget" style={{ ...inputStyle, appearance: "none" }}
                    {...register("budget")} onFocus={handleFocus} onBlur={handleBlur}
                  >
                    <option value="" style={{ background: SURF2 }}>Select range</option>
                    {["Under Rp 10M", "Rp 10M – 30M", "Rp 30M – 100M", "Over Rp 100M"].map(o => (
                      <option key={o} value={o} style={{ background: SURF2 }}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 28 }}>
                <label style={labelStyle} htmlFor="contact-message">Tell Us About Your Project</label>
                <textarea id="contact-message" rows={4} placeholder="Share your goals, challenges, and what growth looks like for you..."
                  style={{ ...inputStyle, resize: "none", borderColor: errors.message ? "#ef4444" : BD }}
                  {...register("message")} onFocus={handleFocus} onBlur={handleBlur}
                />
                {errors.message && <span style={{fontSize:12, color: "#ef4444", marginTop: 4, display:"block"}}>{errors.message.message}</span>}
              </div>
              <button
                type="submit"
                disabled={mutation.isPending}
                style={{
                  width: "100%", padding: "16px",
                  background: `linear-gradient(135deg, ${G} 0%, #D4961A 100%)`,
                  color: "#090909", fontWeight: 700, fontSize: 16,
                  border: "none", borderRadius: 14, cursor: mutation.isPending ? "not-allowed" : "pointer", fontFamily: "'Inter', sans-serif",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  boxShadow: "0 0 40px rgba(200,165,77,0.2)",
                  transition: "all 0.3s ease",
                  opacity: mutation.isPending ? 0.7 : 1
                }}
                onMouseEnter={e => {
                  if(mutation.isPending) return;
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 60px rgba(200,165,77,0.4)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  if(mutation.isPending) return;
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(200,165,77,0.2)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {mutation.isPending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />} 
                {mutation.isPending ? "Sending..." : "Send Message & Request Proposal"}
              </button>
              <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: GR }}>
                🔒 Your data is safe. We respond within 24 business hours.
              </p>
              </form>
            </div>
          )}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          #contact { padding: 100px 32px !important; }
        }
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr !important; }
          #contact { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
}
