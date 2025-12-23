import { ratingIcon, testimonials } from "./data";
import { useTranslation } from "react-i18next";

const TestimonialsSection = () => {
  const { t } = useTranslation();
  const RatingIcon = ratingIcon;

  return (
  <section id="testimonials" className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {t("landing.testimonials.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {t("landing.testimonials.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <RatingIcon key={`${testimonial.author}-${index}`} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 flex-1 text-base leading-relaxed text-slate-600">“{t(testimonial.quote)}”</p>
              <div className="mt-6">
                <p className="text-sm font-semibold text-slate-900">{t(testimonial.author)}</p>
                <p className="text-sm text-slate-500">{t(testimonial.role)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
