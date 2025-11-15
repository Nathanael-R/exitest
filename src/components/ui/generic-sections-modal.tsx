import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useTranslation } from "react-i18next";
import { ScrollArea } from "./scroll-area";
import { PersonaSelect } from "../conversation-analysis/persona-select";

export type SectionItem = {
  id: string;
  title: string;
  description?: string;
};

type GenericSectionsModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sections: SectionItem[];
  selected: string[];
  onToggle: (sectionId: string, checked: boolean) => void;
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
  confirmDisabled?: boolean;
  title?: string;
  subtitle?: string;
  dialogClassName?: string;
  persona?: ConversationPersona;
  onPersonaChange?: (persona: ConversationPersona) => void;
  personaOptions?: ConversationPersona[];
  personaDescription?: string;
};

export default function GenericSectionsModal({
  open,
  onOpenChange,
  sections,
  selected,
  onToggle,
  onCancel,
  onConfirm,
  confirmLabel = "Confirm",
  confirmDisabled,
  title = "Select Sections",
  subtitle,
  dialogClassName,
  persona,
  onPersonaChange,
  personaOptions,
  personaDescription,
}: GenericSectionsModalProps) {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "sm:max-w-[1200px] max-h-[90vh] text-white border border-white/20  max-w-full backdrop-blur-xl shadow-2xl rounded-xl bg-brand-primary",
          dialogClassName
        )}
      >
        <DialogHeader className="">
          {(title || subtitle) && (
            <div className="flex justify-between items-start mb-2">
              <div>
                {title && (
                  <DialogTitle className="text-xl font-semibold text-white mb-2">
                    {title}
                  </DialogTitle>
                )}
                {subtitle && (
                  <p className="text-sm text-gray-400">{subtitle}</p>
                )}
              </div>
            </div>
          )}
        </DialogHeader>

        {persona && onPersonaChange && (
          <div className="px-3 md:px-6 -mt-2 mb-4">
            <PersonaSelect
              value={persona}
              onChange={onPersonaChange}
              options={personaOptions}
              description={personaDescription}
            />
          </div>
        )}

        <ScrollArea className="max-h-72 md:max-h-none">
          <div className="px-3 py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sections.map((section) => (
                <div
                  key={section.id}
                  className={`flex flex-col items-start space-y-3 border rounded-xl p-4 cursor-pointer transition-all backdrop-blur-xs ${
                    selected.includes(section.id)
                      ? "border-white/30 bg-white/5 shadow-lg"
                      : "border-white/20 hover:border-white/40 hover:bg-white/5"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggle(section.id, !selected.includes(section.id));
                  }}
                >
                  <div className="flex items-start justify-between w-full">
                    <div className="flex-1 pr-3">
                      <Label
                        htmlFor={`section-${section.id}`}
                        className="text-base font-medium cursor-pointer text-white leading-tight"
                      >
                        {section.id} – {section.title}
                      </Label>
                      {section.description && (
                        <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                          {section.description}
                        </p>
                      )}
                    </div>
                    <Checkbox
                      id={`section-${section.id}`}
                      checked={selected.includes(section.id)}
                      onCheckedChange={(checked) =>
                        onToggle(section.id, !!checked)
                      }
                      className="w-6 h-6 border-gray-500  data-[state=checked]:text-white mt-1 rounded-md"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="px-6 py-4">
          <div className="w-full flex flex-col sm:flex-row gap-3 justify-end">
            <Button
              variant="ghost"
              onClick={onCancel}
              className="border border-gray-500 flex-1 sm:flex-none"
            >
              {t("common.cancel", "Cancel")}
            </Button>
            <Button
              onClick={onConfirm}
              disabled={!!confirmDisabled}
              className="bg-white text-gray-900 hover:bg-gray-300 flex-1 sm:flex-none"
            >
              {confirmLabel}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
