import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const FinalAppealSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative bg-slate-200 py-20 transition-colors dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 text-center transition-colors sm:px-6">
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-4xl">
          {t("landing.finalAppeal.title")}
        </h2>

        <div className="mt-6 space-y-4 text-left text-lg leading-relaxed text-slate-900 transition-colors dark:text-slate-200">
          <p>
            <Trans
              i18nKey="landing.finalAppeal.body.0"
              components={{
                strong: <strong className="text-slate-900 dark:text-white" />,
              }}
            />
          </p>
          <p>
            <Trans
              i18nKey="landing.finalAppeal.body.1"
              components={{ em: <em /> }}
            />
          </p>
          <p>{t("landing.finalAppeal.body.2")}</p>
        </div>

        <div className="mt-10">
          <Button
            asChild
            size="lg"
            className="bg-white font-semibold text-slate-900 transition-colors hover:bg-white/90 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
          >
            <Link to="/signup">
              {t("landing.finalAppeal.cta")} <ChevronRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalAppealSection;
