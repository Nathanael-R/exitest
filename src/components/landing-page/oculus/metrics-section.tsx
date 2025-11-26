import { useTranslation } from "react-i18next";

const MetricsSection = () => {
  const { t } = useTranslation();
  const metrics = t("landing.metrics.items", { returnObjects: true }) as {
    label: string;
    value: string;
  }[];

  return (
    <section id="company" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("landing.metrics.title")}
          </h2>
          <p className="mt-4 text-lg text-white/70">
            {t("landing.metrics.subtitle")}
          </p>
        </div>

        <dl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
            >
              <dt className="text-xs uppercase tracking-[0.2em] text-white/60">{metric.label}</dt>
              <dd className="mt-3 text-3xl font-semibold">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default MetricsSection;
