import { useTranslation } from "react-i18next";

const FooterSection = () => {
  const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-slate-600 transition-colors dark:bg-slate-950 dark:text-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t border-slate-200 py-8 text-sm text-slate-500 transition-colors dark:border-white/10 dark:text-slate-400">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>{t("landing.footer.copyright", { year: currentYear })}</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#privacy" className="transition hover:text-slate-900 dark:hover:text-white">
                {t("landing.footer.legal.privacy")}
              </a>
              <a href="#terms" className="transition hover:text-slate-900 dark:hover:text-white">
                {t("landing.footer.legal.terms")}
              </a>
              <a href="#cookies" className="transition hover:text-slate-900 dark:hover:text-white">
                {t("landing.footer.legal.cookies")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
