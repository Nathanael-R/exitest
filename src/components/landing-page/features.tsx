import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

const Features = () => {
  const { t } = useTranslation();
  const features = [
    {
      icon: "/SVG.png",
      title: t("landing.features.items.personalized.title"),
      description: t("landing.features.items.personalized.desc"),
    },
    {
      icon: "/SVG-2.png",
      title: t("landing.features.items.emotional.title"),
      description: t("landing.features.items.emotional.desc"),
    },
    {
      icon: "/SVG-3.png",
      title: t("landing.features.items.dashboard.title"),
      description: t("landing.features.items.dashboard.desc"),
    },
    {
      icon: "/SVG-4.png",
      title: t("landing.features.items.always.title"),
      description: t("landing.features.items.always.desc"),
    },
    {
      icon: "/SVG-5.png",
      title: t("landing.features.items.gamified.title"),
      description: t("landing.features.items.gamified.desc"),
    },
  ];

  return (
    <section
      id="features"
      className="py-5 px-6 bg-[url('/laptop-bg.png')] bg-cover bg-center bg-no-repeat space-y-20"
    >
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {t("landing.features.title")}
        </h2>
        <p className="text-xl text-muted-foreground max-w-5xl mx-auto">
          {t("landing.features.subtitle")}
        </p>
      </div>
      <div className="p-2 bg-white/5 backdrop-blur-2xl mx-auto max-w-3xl rounded-2xl">
        <div className="rounded-2xl space-y-3 bg-black/50 py-6 px-8 w-full">
          <h3 className="text-lg font-bold gradient-text">
            {t("landing.features.loveTitle")}
          </h3>
          <div className="flex items-center gap-3">
            <div className="bg-gray-700 w-1 min-h-10" />
            <p className="text-sm">
              {t("landing.features.testimonial1")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-gray-700 w-1 min-h-10" />
            <p className="text-sm">
              {t("landing.features.testimonial2")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center flex-wrap gap-2 py-16 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <Card
            key={index}
            className="border-0  bg-black/30 text-white max-w-sm"
          >
            <CardContent className="p-6">
              <div className="mb-4 flex items-center justify-center">
                <img src={feature.icon} alt={feature.title} className="size-12 object-contain" />
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-smooth text-center">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-center">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Features;
