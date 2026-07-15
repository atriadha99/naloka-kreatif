// ═══════════════════════════════════════════════════════════════════════════
// TrustedBy — Infinite logo marquee
// ═══════════════════════════════════════════════════════════════════════════
import { SURF, BD, GR } from "@/app/lib/tokens";

const BRANDS = ["Tokopedia", "Shopee", "Traveloka", "Gojek", "OVO", "Dana", "Lazada", "Zalora", "Grab", "Bukalapak", "Tiket.com", "Blibli"];

export default function TrustedBySection() {
  return (
    <section aria-label="Trusted brands" style={{
      padding: "52px 0", background: SURF,
      borderTop: `1px solid ${BD}`, borderBottom: `1px solid ${BD}`,
      overflow: "hidden",
    }}>
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <span style={{ fontSize: 12, color: GR, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500 }}>
          Trusted by 50+ leading Indonesian brands
        </span>
      </div>
      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Fade edges */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 100, background: `linear-gradient(90deg, ${SURF}, transparent)`, zIndex: 2, pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 100, background: `linear-gradient(270deg, ${SURF}, transparent)`, zIndex: 2, pointerEvents: "none" }} />
        <div style={{
          display: "flex", gap: 80, alignItems: "center",
          animation: "marquee 32s linear infinite",
          width: "max-content",
        }}>
          {[...BRANDS, ...BRANDS].map((brand, i) => (
            <div key={i} style={{
              fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.15)",
              fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em",
              whiteSpace: "nowrap", cursor: "default", transition: "color 0.3s, transform 0.3s",
              userSelect: "none",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)"; (e.currentTarget as HTMLElement).style.transform = "scale(1.05)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.15)"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >{brand}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
