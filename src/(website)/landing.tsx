import { useEffect, useState } from "react";

import FAQSection from "@/components/landing-page/oculus/faq";
import FinalAppealSection from "@/components/landing-page/oculus/final-appeal-section";
import FooterSection from "@/components/landing-page/oculus/footer-section";
import HeroSection from "@/components/landing-page/oculus/hero-section";
import HowItWorksSection from "@/components/landing-page/oculus/how-it-works";
import Navbar from "@/components/landing-page/oculus/navbar";
import PrimaryFeaturesSection from "@/components/landing-page/oculus/primary-features-section";
import ValueTwo from "@/components/landing-page/oculus/value-two";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "landing.theme";

const getInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return "light";
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
};

export default function LandingPage() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={theme === "dark" ? "dark w-full" : `${undefined} w-full`}>
      <main
        data-theme={theme}
        className="min-h-screen w-full bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100"
      >
        <div className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Navbar theme={theme} onToggleTheme={toggleTheme} />
            <HeroSection />
          </div>
        </div>

      <PrimaryFeaturesSection />
      <HowItWorksSection />
      <ValueTwo />
  {/* <MetricsSection /> */}
      {/* <TestimonialsSection /> */}
      {/* <PricingSection /> */}
      <FAQSection />
      <FinalAppealSection />

      <FooterSection />
      </main>
    </div>
  );
}
