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
    <section className="relative overflow-hidden py-20 transition-colors sm:py-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* <div className="absolute inset-0 bg-gradient-to-b from-white via-white/30 to-transparent dark:from-slate-950 dark:via-slate-900/20" /> */}
        <img
          src="/audio-bg.png"
          alt=""
          role="presentation"
          className="h-full w-full object-cover object-center opacity-15 dark:opacity-20"
          loading="lazy"
        />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1 text-sm text-slate-600 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
          {t("landing.hero.badge")}
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-5xl lg:text-6xl">
          {t("landing.hero.title")}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-600 transition-colors dark:text-slate-300">
          {t("landing.hero.subtitle")}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-black py-3 text-base font-semibold shadow-lg shadow-slate-900/10 transition-colors dark:bg-white dark:text-slate-900 dark:shadow-slate-900/30 hover:text-slate-600"
          >
            <Link to={heroCtas.primary.href}>
              {t(heroCtas.primary.label)}
              <ChevronRight />
            </Link>
          </Button>
        </div>
        <div className="flex justify-center pt-5 md:pt-10">
          <video autoPlay loop muted playsInline className="h-48 object-cover" src="/Onioko-anim.mp4"/>
        </div>
        {/* <ul className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
          {highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <ListIcon className="size-4 text-slate-400" />
              {item}
            </li>
          ))}
        </ul> */}
      </div>
    </section>
  );
};

export default HeroSection;
