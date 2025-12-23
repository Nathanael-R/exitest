import { useTranslation } from "react-i18next";

const Footer = () => {
  const date = new Date();
  const { t } = useTranslation();
  return (
    <footer className="border-t border-border/10 pt-10 text-gray-400">
      <div className="flex flex-col md:flex-row md:justify-between items-center">
        <div className="space-x-10 mb-5">
          <a href="#" className="hover:text-white text-sm">
            {t("landing.footer.privacy")}
          </a>
          <a href="#" className="hover:text-white text-sm">
            {t("landing.footer.terms")}
          </a>
        </div>
        <span className="text-sm">{t("landing.footer.copyright", { year: date.getFullYear() })}</span>
      </div>
    </footer>
  );
};

export default Footer;
