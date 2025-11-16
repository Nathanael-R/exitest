import GenericSectionsModal, {
  SectionItem,
} from "@/components/ui/generic-sections-modal";
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useOniokoUser } from "@/hooks/useOniokoUser";

interface ConversationSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversationId: string | null; // Now accepts the session ID
}

const sectionsData: SectionItem[] = [
  {
    id: "2.2",
    title: "Detection of Emotional Highlights & Shifts",
    description:
      "Tracks emotional intensity and shifts over time, flagging key moments like spikes in stress or changes in mood.",
  },
  {
    id: "2.3",
    title: "Extraction of Needs, Objections, Ideas",
    description:
      "Analyzes the transcript to identify and categorize user needs, objections, and ideas, each linked to when they were expressed.",
  },
  {
    id: "2.4",
    title: " Behavioral-Based Action Recommendation",
    description:
      "Uses behavioral and emotional signals to generate actionable suggestions, helping guide next steps or responses.",
  },
  {
    id: "2.5",
    title: " Auto-Generated Protocol with Annotations",
    description:
      "Creates a structured session log with layered emotion, behavior, highlights, and recommendations for detailed review.",
  },
];

export function ConversationSelectionModal({
  isOpen,
  onClose,
  conversationId,
}: ConversationSelectionModalProps) {
  const DEFAULT_PERSONA: ConversationPersona = "salesperson";
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "2.3",
    "2.4",
  ]);
  const [persona, setPersona] = useState<ConversationPersona>(DEFAULT_PERSONA);
  const navigate = useNavigate();
  const { isSuperAdmin } = useOniokoUser();

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };
  const { t } = useTranslation();
  const handleViewSelected = () => {
    if (conversationId) {
      const sectionsQuery = selectedSections.join(",");
      navigate(
        `/student-dashboard/workflows/conversation-analysis/session/${conversationId}?sections=${sectionsQuery}&persona=${persona}`
      );
      onClose();
    } else {
      // Handle case where conversationId is null (e.g., show an error or prevent navigation)
      console.warn("No session ID provided to the modal for navigation.");
    }
  };
  return (
    <GenericSectionsModal
      open={isOpen}
      onOpenChange={onClose}
      sections={sectionsData.map((s) => ({
        ...s,
        title: t(
          `admin.xtm.selection.sections.${s.id}.title`,
          t(`workflows.conversationAnalysis.title`)
        ),
        description: t(`admin.xtm.selection.sections.${s.id}.description`, ""),
      }))}
      selected={selectedSections}
      onToggle={handleCheckboxChange}
      onCancel={onClose}
      onConfirm={handleViewSelected}
      confirmDisabled={selectedSections.length === 0}
      confirmLabel={t(
        "admin.xtm.selection.confirmLabel",
        `View Selected Sections(${selectedSections.length})`,
        { count: selectedSections.length }
      )}
      title={t(
        "admin.xtm.selection.title",
        "Conversation Analysis and Summary"
      )}
      subtitle={t(
        "admin.xtm.selection.subtitle",
        "Select sections to display, You can add more later"
      )}
      persona={isSuperAdmin ? persona : undefined}
      onPersonaChange={isSuperAdmin ? setPersona : undefined}
      personaDescription={
        isSuperAdmin
          ? t(
              "conversation.detail.persona.description",
              "Choose a persona to tailor the analysis outcome."
            )
          : undefined
      }
    />
  );
}
