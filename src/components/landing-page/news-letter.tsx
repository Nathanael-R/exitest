import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const Newsletter = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <section className="py-6 md:py-24">
      <div className="flex flex-col md:flex-row md:justify-between">
        <div className="">
          <h3 className="text-2xl font-bold mb-4">{t("landing.newsletter.title")}</h3>
          <p className="text-muted-foreground mb-8">
            {t("landing.newsletter.subtitle")}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex">
          <Input
            type="email"
            placeholder={t("landing.newsletter.placeholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-white/20 md:min-w-96"
            required
          />
          <Button
            type="submit"
            className=""
          >
            {t("landing.newsletter.subscribe")}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
