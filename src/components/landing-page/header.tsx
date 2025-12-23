import { Button } from "@/components/ui/button";
import { Crown } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/language-switcher";

const Header = () => {
  const { t } = useTranslation();
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <span className="font-semibold text-xl">KASTEL</span>
        <Crown fill="white"/>
      </div>
      <div className="flex items-center space-x-4">
        <LanguageSwitcher />
        <Button asChild variant="ghost" className="text-white">
          <Link to="/login">{t("app.login")}</Link>
        </Button>
        <Button asChild className="bg-blue-900/40 border border-blue-400/30 text-white hover:bg-blue-500/90 hover:scale-105 transition-transform">
          <Link to="/signup">{t("app.signup")}</Link>
        </Button>
      </div>
    </header>
  );
};

export default Header;
