import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const FinalAppealSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-b from-slate-100 to-slate-200/70 transition-colors dark:from-slate-950 dark:to-slate-900">
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-70 blur-2xl [mask-image:radial-gradient(60%_50%_at_50%_50%,black,transparent)] dark:opacity-60"
      >
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-400/40 dark:bg-cyan-500/20" />
        <div className="absolute -bottom-24 left-1/3 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-blue-500/30 dark:bg-blue-600/20" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl rounded-2xl border border-white/40 bg-white/60 p-8 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-white/50 sm:p-10 dark:border-white/10 dark:bg-slate-900/60">
          {/* decorative translucent blobs at card edges (more visible + glow) */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-gradient-to-tr from-rose-400/60 to-pink-300/30 blur-2xl mix-blend-overlay transform-gpu rotate-12 dark:from-rose-500/40 dark:to-pink-400/20"
          />
          {/* soft glow behind the main blob */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-rose-400/10 blur-3xl mix-blend-screen dark:bg-rose-500/6"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute -left-8 -bottom-8 h-40 w-40 rounded-full bg-gradient-to-bl from-indigo-400/55 to-blue-400/30 blur-2xl mix-blend-overlay transform-gpu -rotate-12 dark:from-indigo-600/35 dark:to-blue-500/18"
          />
          {/* soft glow behind the second blob */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-14 -bottom-14 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl mix-blend-screen dark:bg-indigo-600/6"
          />
          <h2 className="text-balance text-center text-3xl font-semibold tracking-tight text-slate-900 transition-colors sm:text-4xl md:text-5xl dark:text-white">
            {t("landing.finalAppeal.title")}
          </h2>

          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-pretty text-left text-lg leading-relaxed text-slate-700 transition-colors sm:text-xl dark:text-slate-200">
            <p>
              <Trans
                i18nKey="landing.finalAppeal.body.0"
                components={{
                  strong: <strong className="text-slate-900 dark:text-white" />,
                }}
              />
            </p>
            <p>
              <Trans i18nKey="landing.finalAppeal.body.1" components={{ em: <em /> }} />
            </p>
            <p>{t("landing.finalAppeal.body.2")}</p>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="group inline-flex items-center gap-2 rounded-lg p-6 text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-500 hover:to-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:opacity-90 dark:shadow-cyan-500/10"
            >
              <Link to="/signup">
                {t("landing.finalAppeal.cta")} <ChevronRight className="size-5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalAppealSection;
