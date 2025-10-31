import FAQSection from "@/components/landing-page/oculus/faq";
import FooterSection from "@/components/landing-page/oculus/footer-section";
import HeroSection from "@/components/landing-page/oculus/hero-section";
import HowItWorksSection from "@/components/landing-page/oculus/how-it-works";
import MetricsSection from "@/components/landing-page/oculus/metrics-section";
import Navbar from "@/components/landing-page/oculus/navbar";
import PricingSection from "@/components/landing-page/oculus/pricing-section";
import PrimaryFeaturesSection from "@/components/landing-page/oculus/primary-features-section";

export default function LandingPage() {

  return (
 <main className="min-h-screen w-full bg-white text-slate-900">
      <div className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Navbar />
          <HeroSection />
        </div>
      </div>

  <PrimaryFeaturesSection />
  <HowItWorksSection />
  <MetricsSection />
      {/* <TestimonialsSection /> */}
      <PricingSection />
      <FAQSection />
      <FooterSection />
    </main>
  );
}
