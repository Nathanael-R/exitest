import { setLanguage } from "@/lib/i18n";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";

interface IProps {
  className?: string;
  forceReload?: boolean;
  onChange?: (code: string) => void;
}
export function LanguageSwitcher({ className, forceReload = true, onChange }: IProps) {
  const { i18n } = useTranslation();
  const lng = i18n.language || "en";
  const qc = useQueryClient();

  const toggle = async () => {
    const next = lng.startsWith("es") ? "en" : "es";
    // Save scroll position to restore after reload
    const scrollY = window.scrollY;
    try { sessionStorage.setItem("__scrollY__", String(scrollY)); } catch { /* ignore */ }
    await setLanguage(next);
    try {
      await qc.invalidateQueries({ predicate: () => true });
    } catch { /* ignore invalidate errors */ }
    // Force reload so that all SSR/static parts pick up new lang
    if (forceReload) {
      window.location.reload();
    }
    onChange?.(next);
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
