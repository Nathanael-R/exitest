import GenericSectionsModal, {
  SectionItem,
} from "@/components/ui/generic-sections-modal";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface CrmSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversationId: string | null; // Now accepts the session ID
}

const sectionsData: SectionItem[] = [
  {
    id: "3.1",
    title: "Lead Scoring Based on Emotions and Content",
    description:
      "View how emotional tone, objections, and verbal cues contribute to a contact’s lead score and readiness label.",
  },
  {
    id: "3.2",
    title: " CRM Tag Assignment Based on Gestures, Tone, Keywords",
    description:
      "See which tags were applied during the session and what triggered them, like keywords, tone shifts, or gestures.",
  },
  {
    id: "3.3",
    title: "Persona Mapping Through Visual and Verbal Cues",
    description:
      "Explore persona traits detected from tone, expressions, and speech patterns to better understand communication style.",
  },
  {
    id: "3.4",
    title: "Contact Status Updates Based on Session Behavior",
    description:
      "Track CRM status or pipeline changes triggered by key moments like objections or emotional shifts.",
  },

  {
    id: "3.5",
    title: " 3.5 – Triggers for Follow-Up Automations Based on Behavior",
    description:
      "Check what follow-up actions were triggered based on behavior, and which conditions led to each step.",
  },
];

export function CrmSelectionModal({
  isOpen,
  onClose,
  conversationId,
}: CrmSelectionModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "3.3",
    "3.4",
    "3.5",
  ]);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };

  const handleViewSelected = () => {
    if (conversationId) {
      const sectionsQuery = selectedSections.join(",");
      navigate(
        `/student-dashboard/workflows/crm-integration/session/${conversationId}?sections=${sectionsQuery}`
      );
      onClose();
    } else {
      console.warn(
        "No conversationId provided to the CRM modal for navigation."
      );
    }
  };

  return (
    <GenericSectionsModal
      open={isOpen}
      onOpenChange={onClose}
      sections={sectionsData.map((s) => ({
        ...s,
        title: t(`admin.xtm.selection.sections.${s.id}.title`, s.title ?? ""),
        description: t(
          `admin.xtm.selection.sections.${s.id}.description`,
          s.description ?? ""
        ),
      }))}
      selected={selectedSections}
      onToggle={handleCheckboxChange}
      onCancel={onClose}
      onConfirm={handleViewSelected}
      confirmDisabled={selectedSections.length === 0}
      confirmLabel={t("admin.xtm.selection.confirmLabel", `View Selected Sections(${selectedSections.length})`, { count: selectedSections.length })}
      title={t("admin.xtm.selection.title", "Conversation Analysis and Summary")}
      subtitle={t("admin.xtm.selection.subtitle", "Select sections to display, You can add more later")}
      dialogClassName="sm:max-w-[900px]"
    />
  );
}
