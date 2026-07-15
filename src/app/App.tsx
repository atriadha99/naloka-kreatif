// ═══════════════════════════════════════════════════════════════════════════
// Naloka Kreatif — Premium Company Profile Website
// Main App Orchestrator
// ═══════════════════════════════════════════════════════════════════════════
import { BG } from "@/app/lib/tokens";

// Sections
import Navbar from "@/app/components/sections/Navbar";
import HeroSection from "@/app/components/sections/Hero";
import TrustedBySection from "@/app/components/sections/TrustedBy";
import AboutSection from "@/app/components/sections/About";
import WhyNalokaSection from "@/app/components/sections/WhyNaloka";
import ServicesSection from "@/app/components/sections/Services";
import WorkflowSection from "@/app/components/sections/Workflow";
import PortfolioSection from "@/app/components/sections/Portfolio";
import StatsSection from "@/app/components/sections/Stats";
import TestimonialsSection from "@/app/components/sections/Testimonials";
import PricingSection from "@/app/components/sections/Pricing";
import FAQSection from "@/app/components/sections/FAQ";
import CTABannerSection from "@/app/components/sections/CTABanner";
import ContactSection from "@/app/components/sections/Contact";
import Footer from "@/app/components/sections/Footer";

// UI
import CursorGlow from "@/app/components/ui-custom/CursorGlow";
import FloatingCTA from "@/app/components/ui-custom/FloatingCTA";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: BG,
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* Cursor glow effect — desktop only */}
      <CursorGlow />

      {/* Floating CTA button */}
      <FloatingCTA />

      {/* Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main>
        <HeroSection />
        <TrustedBySection />
        <AboutSection />
        <WhyNalokaSection />
        <ServicesSection />
        <WorkflowSection />
        <PortfolioSection />
        <StatsSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <CTABannerSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
