import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const Academy = () => {
  const { t } = useTranslation();
  return (
    <section id="academy" className="py-24 px-6">
      <div className="container mx-auto max-w-3xl bg-[url('/sales-bg.png')] bg-cover bg-center bg-no-repeat rounded-2xl h-128 text-center mb-8 space-y-5 flex flex-col items-center">
        <p className="text-white/90 font-medium border border-white/30 w-fit py-1 px-3 rounded-full">
          {t("landing.academy.pill")}
        </p>
        <h2 className="text-4xl md:text-5xl font-bold max-w-2xl">
          {t("landing.academy.title")}
        </h2>
        <p className="text-xl text-muted-foreground mt-6 max-w-3xl mx-auto">
          {t("landing.academy.subtitle")}
        </p>
        <Button className="text-center mt-5 opacity-95">{t("landing.academy.cta")}</Button>
      </div>
    </section>
  );
};

export default Academy;
