import { CalendarClock, Eye, BarChart3 } from "lucide-react";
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
      className="bg-gradient-to-b from-white to-slate-50 py-20 transition-colors dark:from-slate-950 dark:to-slate-900"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <img src="/test-logo.png" className="h-72 mx-auto"/>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-4xl">
            {t("landing.howItWorks.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600 transition-colors dark:text-slate-300">
            {t("landing.howItWorks.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map((s, index) => {
            const icons = [CalendarClock, Eye, BarChart3];
            const StepIcon = icons[index] ?? CalendarClock;
            return (
              <div
                key={s.title}
                className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white transition-colors dark:bg-white dark:text-slate-900">
                  <StepIcon className="size-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900 transition-colors dark:text-white">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600 transition-colors dark:text-slate-300">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
