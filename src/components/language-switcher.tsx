import { setLanguage } from "@/lib/i18n";
import { useTranslation } from "react-i18next";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n } = useTranslation();
  const lng = i18n.language || "en";

  const toggle = () => {
    const next = lng.startsWith("es") ? "en" : "es";
    setLanguage(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`bg-white/5 border border-white/20 text-white rounded-full px-4 py-1 text-sm ${className ?? ""}`}
    >
      {lng.startsWith("es") ? "ES" : "EN"}
    </button>
  );
}

export default LanguageSwitcher;
