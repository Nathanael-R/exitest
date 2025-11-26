import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const DEFAULT_PERSONA_OPTIONS: ConversationPersona[] = [
  "coach",
  "CEO",
  "speaker",
  "salesperson",
];

const formatPersonaLabel = (value: ConversationPersona) =>
  value === value.toUpperCase()
    ? value
    : value.charAt(0).toUpperCase() + value.slice(1);

const DEFAULT_DESCRIPTION =
  "These personas influence the generated insights. Choose the one that best matches your context.";

export interface PersonaSelectProps {
  value: ConversationPersona;
  onChange: (persona: ConversationPersona) => void;
  options?: ConversationPersona[];
  description?: string;
  className?: string;
  triggerClassName?: string;
  showDescription?: boolean;
}

export function PersonaSelect({
  value,
  onChange,
  options,
  description,
  className,
  triggerClassName,
  showDescription = true,
}: PersonaSelectProps) {
  const { t } = useTranslation();
  const personas = options?.length ? options : DEFAULT_PERSONA_OPTIONS;
  // prefer passed description, then translation key, then default english text
  const helperText = description ?? t("persona.description", DEFAULT_DESCRIPTION);
  const shouldShowDescription = showDescription && helperText;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {shouldShowDescription && (
        <p className="text-sm text-gray-300">{helperText}</p>
      )}
      <Select
        value={value}
        onValueChange={(next) => onChange(next as ConversationPersona)}
      >
        <SelectTrigger
          className={cn(
            "w-full bg-white/10 border border-white/30 text-white h-11 rounded-lg",
            triggerClassName
          )}
        >
          <SelectValue placeholder={t("persona.title", "Persona")} />
        </SelectTrigger>
        <SelectContent className="bg-black text-white border border-white/20">
          {personas.map((option) => {
            // translation keys are camelCase in the i18n object for some entries
            // normalize lookup: prefer explicit mapping for salesperson
            const lookupKey =
              String(option).toLowerCase() === "salesperson"
                ? "salesPerson"
                : String(option).toLowerCase();
            const label = t(
              `persona.options.${lookupKey}`,
              formatPersonaLabel(option)
            );

            return (
              <SelectItem key={option} value={option}>
                {label}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}
