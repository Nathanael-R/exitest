import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

const HowItWorks = () => {
  const { t } = useTranslation();
  const steps = [
    {
      step: t("landing.how.steps.1.step"),
      title: t("landing.how.steps.1.title"),
      description: t("landing.how.steps.1.desc"),
    },
    {
      step: t("landing.how.steps.2.step"),
      title: t("landing.how.steps.2.title"),
      description: t("landing.how.steps.2.desc"),
    },
    {
      step: t("landing.how.steps.3.step"),
      title: t("landing.how.steps.3.title"),
      description: t("landing.how.steps.3.desc"),
    },
  ];

  return (
    <section id="how-it-works" className="py-10 md:py-24 md:px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-5">
          <div className="border w-fit mx-auto rounded-full px-4 py-1 text-white/90 border-white/30">
            <span className="">{t("landing.how.pill")}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t("landing.how.title")}</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-muted/5 border-border/10">
            <CardContent className="md:px-8">
              <h3 className="text-xl font-semibold text-gray-500 mb-5">
                {t("landing.how.subtitle")}
              </h3>

              <div className="space-y-6">
                {steps.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-6 rounded-xl bg-muted/5"
                  >
                    <div className="">
                      <p className="text-gray-500">{item.step}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-lg font-medium mb-1 text-white/90">
                        {item.title}
                      </h5>
                      <p className="text-white/80">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
