import { useEffect, useState } from "react";
import { motion } from "framer-motion";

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

  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" } as const,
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
        className="relative min-h-screen w-full bg-white font-geist text-slate-900 transition-colors duration-300 dark:bg-[#020617] dark:text-slate-100"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px]"></div>
        </div>

        <div className="sticky top-0 z-50 border-b border-white/5 bg-white/5 backdrop-blur-xl transition-all duration-300">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Navbar theme={theme} onToggleTheme={toggleTheme} />
          </div>
        </div>

        <div className="relative z-10 overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <motion.div {...fadeInUp}>
              <HeroSection />
            </motion.div>
          </div>
        </div>

        <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
          <PrimaryFeaturesSection />
        </motion.div>

        <motion.div {...fadeInUp}>
          <HowItWorksSection />
        </motion.div>

        <motion.div {...fadeInUp}>
          <ValueTwo />
        </motion.div>

        {/* <MetricsSection /> */}
        {/* <TestimonialsSection /> */}
        {/* <PricingSection /> */}

        <motion.div {...fadeInUp}>
          <FAQSection />
        </motion.div>

        <motion.div {...fadeInUp}>
          <FinalAppealSection />
        </motion.div>

        <FooterSection />
      </main>
    </div>
  );
}
