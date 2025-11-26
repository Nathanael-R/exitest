import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { heroCtas } from "./data";
import { ChevronRight } from "lucide-react";

const HeroSection = () => {
  const { t } = useTranslation();
  //const PrimaryIcon = heroCtas.primary.icon;
  //const SecondaryIcon = heroCtas.secondary.icon;
  //const ListIcon = listIcon;
  //const highlights = t("landing.hero.highlights", { returnObjects: true }) as string[];

  return (
    <section className="relative overflow-hidden py-20 transition-colors sm:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* <div className="absolute inset-0 bg-gradient-to-b from-white via-white/30 to-transparent dark:from-slate-950 dark:via-slate-900/20" /> */}
        {/* <img
          src="/audio-bg.png"
          alt=""
          role="presentation"
          className="h-full w-full object-cover object-center opacity-15 dark:opacity-20"
          loading="lazy"
        /> */}
      </div>

      <div className="mx-auto max-w-5xl text-center">
        <div className="mb-8 flex justify-center">
          <span className="relative inline-flex overflow-hidden rounded-full p-[1px]">
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-white px-4 py-1 text-sm font-medium text-slate-900 backdrop-blur-3xl dark:bg-slate-950 dark:text-white">
              {t("landing.hero.badge")}
            </span>
          </span>
        </div>
        
        <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-6xl lg:text-7xl">
          <span className="block text-slate-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-b dark:from-white dark:to-slate-400">
            {t("landing.hero.title")}
          </span>
        </h1>
        
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 transition-colors dark:text-slate-400">
          {t("landing.hero.subtitle")}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="relative h-12 overflow-hidden rounded-full bg-slate-900 px-8 text-base font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-indigo-500/25 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            <Link to={heroCtas.primary.href}>
              {t(heroCtas.primary.label)}
              <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="relative mt-16 sm:mt-24 flex items-center justify-center">
          <div className="relative rounded-2xl border border-slate-200 bg-white/50 p-2 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <div className="overflow-hidden rounded-xl bg-slate-900/5 dark:bg-slate-900/50">
               <video autoPlay loop muted playsInline className="h-48 object-cover rounded-lg shadow-2xl" src="/Onioko-anim.mp4"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
