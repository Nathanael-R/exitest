import { Button } from "@/components/ui/button";
import { pricingCheckIcon, pricingPlans } from "./data";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const PricingSection = () => {
  const { t } = useTranslation();
  const CheckIcon = pricingCheckIcon;

  return (
  <section id="pricing" className="bg-gradient-to-b from-slate-50 to-slate-100 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {t("landing.pricing.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {t("landing.pricing.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan) => {
            const isHighlight = Boolean(plan.highlight);
            const buttonClasses = isHighlight
              ? "bg-white text-slate-900 hover:bg-white/90"
              : "border-slate-200 text-slate-900 hover:bg-slate-100";
            const wrapperClasses = isHighlight
              ? "border-slate-900 bg-slate-900 text-white shadow-xl"
              : "";

            const planName = t(plan.name);
            const planDescription = t(plan.description);
            const planPrice = t(plan.price);
            const planCadence = plan.cadence ? t(plan.cadence) : null;
            const planFeatures = plan.features.map((feature) => t(feature));
            const planCta = t(plan.cta);

            return (
              <div
                key={plan.name}
                className={`flex h-full flex-col rounded-3xl border border-slate-200 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${wrapperClasses} ${isHighlight ? "bg-black" : "bg-white"}`}
              >
                {isHighlight ? (
                  <span className="inline-flex w-fit items-center justify-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                    {t("landing.pricing.highlightTag")}
                  </span>
                ) : null}
                <h3 className="mt-4 text-2xl font-semibold">{planName}</h3>
                <p className={`mt-3 text-sm ${isHighlight ? "text-white/80" : "text-slate-600"}`}>
                  {planDescription}
                </p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold">{planPrice}</span>
                  {planCadence ? (
                    <span className={`text-sm ${isHighlight ? "text-white/70" : "text-slate-500"}`}>
                      {planCadence}
                    </span>
                  ) : null}
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {planFeatures.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckIcon className={`size-4 ${isHighlight ? "text-white" : "text-slate-500"}`} />
                      <span className={isHighlight ? "text-white/90" : "text-slate-600"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <Button
                    asChild
                    size="lg"
                    variant={isHighlight ? "secondary" : "outline"}
                    className={`w-full font-semibold ${buttonClasses}`}
                  >
                    {plan.external ? (
                      <a href={plan.ctaHref} target="_blank" rel="noreferrer">
                        {planCta}
                      </a>
                    ) : (
                      <Link to={plan.ctaHref}>{planCta}</Link>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
