import { faqs } from "./data";
import { useTranslation } from "react-i18next";

const FAQSection = () => {
  const { t } = useTranslation();
  return (
    <section
      id="faq"
      className="bg-slate-50 py-20 transition-colors dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-4xl">
            {t("landing.faq.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600 transition-colors dark:text-slate-300">
            {t("landing.faq.subtitle")}
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-3xl border border-slate-200 bg-white p-0 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold text-slate-900 transition-colors marker:content-[''] dark:text-white">
                {t(faq.question)}
                <span className="flex size-8 items-center justify-center rounded-full border border-slate-200 text-base text-slate-500 transition group-open:rotate-45 dark:border-slate-700 dark:text-slate-300">
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 text-base leading-relaxed text-slate-600 transition-colors dark:text-slate-300">
                {t(faq.answer)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
