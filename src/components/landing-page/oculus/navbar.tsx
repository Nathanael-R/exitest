import LanguageSwitcher from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <header className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100/70">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
          OC
        </div>
        <span className="text-xl font-semibold tracking-tight">
          {t("app.brand")}
        </span>
      </div>

      {/* <nav className="order-last flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 sm:order-none">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleSmoothScroll(e, link.href)}
            className="transition hover:text-slate-900"
          >
            {link.label}
          </a>
        ))}
      </nav> */}
      <div className="flex items-center gap-3">
        <div className="bg-black rounded-full p-1">
        <LanguageSwitcher className="bg-white text-black border-none py-0"/>
        </div>
        <Button
          asChild
          variant="ghost"
          className="text-slate-700 hover:text-slate-900"
        >
          <Link to="/login">{t("app.login")}</Link>
        </Button>
        <Button asChild className="py-2 text-sm font-semibold hover:text-pink-200 text-black">
          <Link to="/signup" className="border text-black">{t("app.signup")}</Link>
        </Button>
      </div>
    </header>
  );
};

export default Navbar;
