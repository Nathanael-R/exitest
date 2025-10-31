import { primaryFeatures } from "./data";
import { useTranslation } from "react-i18next";

const PrimaryFeaturesSection = () => {
  const { t } = useTranslation();

  return (
  <section id="product" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {t("landing.primaryFeatures.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {t("landing.primaryFeatures.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {primaryFeatures.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white">
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{t(feature.title)}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{t(feature.description)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrimaryFeaturesSection;
