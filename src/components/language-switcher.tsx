import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { setLanguage } from "@/lib/i18n";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Separator } from "./ui/separator";

interface IProps {
  className?: string;
  forceReload?: boolean;
  onChange?: (code: string) => void;
}

const LANGS = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
];

export function LanguageSwitcher({
  className,
  onChange,
}: IProps) {
  const { i18n } = useTranslation();
  const qc = useQueryClient();
  const current = i18n.language?.slice(0, 2) || "en";

  const currentLang = useMemo(
    () => LANGS.find((l) => current.startsWith(l.code)) || LANGS[0],
    [current]
  );

  const applyLanguage = useCallback(
    async (next: string) => {
      if (!next || next === current) return;
      const scrollY = window.scrollY;
      try {
        sessionStorage.setItem("__scrollY__", String(scrollY));
      } catch {
        /* ignore */
      }
      await setLanguage(next);
      try {
        await qc.invalidateQueries({ predicate: () => true });
      } catch {
        /* ignore */
      }
      // if (forceReload) {
      //   window.location.reload();
      // }
      onChange?.(next);
    },
    [current, onChange, qc]
  );

  return (
    <Select value={current} onValueChange={applyLanguage}>
      <SelectTrigger
        className={`w-fit bg-white/5 border border-white/20 text-white rounded-full h-9 px-3 [&>span]:line-clamp-none ${
          className ?? ""
        }`}
      >
        <SelectValue placeholder="Language">
          <span className="inline-flex items-center gap-2">
            <span className="text-base leading-none">{currentLang.flag}</span>
            <span className="uppercase">{currentLang.label.slice(0, 2)}</span>
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="min-w-[160px] bg-black text-white border-white/20">
        <p className="text-sm px-2">Select Language</p>
        <Separator className="h-1 bg-white/50 my-2" />
        {LANGS.map(({ code, label, flag }) => (
          <SelectItem key={code} value={code} className="gap-2">
            <span className="inline-flex items-center gap-2">
              <span className="text-base leading-none">{flag}</span>
              <span>{label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default LanguageSwitcher;
