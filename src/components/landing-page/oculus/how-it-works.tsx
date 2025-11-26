import { motion } from "framer-motion";
import { BarChart3, CalendarClock, Eye } from "lucide-react";
import { useTranslation } from "react-i18next";

const HowItWorksSection = () => {
  const { t } = useTranslation();
  const steps = t("landing.howItWorks.steps", { returnObjects: true }) as {
    title: string;
    description: string;
  }[];

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-slate-50 py-20 transition-colors dark:bg-slate-950"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <img src="/test-logo.png" className="h-72 mx-auto" />
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-4xl">
            {t("landing.howItWorks.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600 transition-colors dark:text-slate-300">
            {t("landing.howItWorks.subtitle")}
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {steps.map((s, index) => {
            const icons = [CalendarClock, Eye, BarChart3];
            const StepIcon = icons[index] ?? CalendarClock;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/50 p-8 backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-indigo-500/50 dark:hover:shadow-indigo-500/10"
              >
                {/* Step Number Background */}
                <div className="absolute -right-4 -top-4 text-9xl font-bold text-slate-100 opacity-50 transition-colors group-hover:text-slate-200 dark:text-slate-800 dark:group-hover:text-slate-800/80">
                  0{index + 1}
                </div>

                <div className="relative z-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:bg-indigo-600 dark:bg-slate-800 dark:text-white dark:group-hover:bg-indigo-500">
                    <StepIcon className="size-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900 transition-colors dark:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 transition-colors dark:text-slate-300">
                    {s.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
