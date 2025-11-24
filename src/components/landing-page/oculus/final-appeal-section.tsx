import { Button } from "@/components/ui/button";
import { ChevronRight, Sparkles } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const FinalAppealSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden py-24 bg-[#020617]">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-950/50 p-8 shadow-2xl backdrop-blur-xl sm:p-12 overflow-hidden group">
          {/* Animated Border Gradient */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
            style={{
              backgroundSize: "200% 100%",
              animation: "shimmer 2s infinite linear",
            }}
          />

          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-indigo-500/30 rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-indigo-500/30 rounded-br-3xl" />

          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium uppercase tracking-wider mb-8">
              <Sparkles className="w-3 h-3" />
              System Status: Ready
            </div>

            <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl mb-8">
              {t("landing.finalAppeal.title")}
            </h2>

            <div className="mx-auto max-w-3xl space-y-6 text-pretty text-lg leading-relaxed text-slate-400 sm:text-xl">
              <p>
                <Trans
                  i18nKey="landing.finalAppeal.body.0"
                  components={{
                    strong: <strong className="text-white font-semibold" />,
                  }}
                />
              </p>
              <p>
                <Trans
                  i18nKey="landing.finalAppeal.body.1"
                  components={{
                    em: <em className="text-indigo-400 not-italic" />,
                  }}
                />
              </p>
              <p>{t("landing.finalAppeal.body.2")}</p>
            </div>

            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="relative group overflow-hidden rounded-full px-8 py-6 text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all duration-300 shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)] hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.6)]"
              >
                <Link to="/signup" className="flex items-center gap-2">
                  <span className="relative z-10">
                    {t("landing.finalAppeal.cta")}
                  </span>
                  <ChevronRight className="size-5 transition-transform group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalAppealSection;
