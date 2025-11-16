import GenericSectionsModal, {
  SectionItem,
} from "@/components/ui/generic-sections-modal";
import { ModalProps } from "@/types/modal-props";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";
import { getUserRoleCached } from "@/lib/authRole";
import { useTranslation } from "react-i18next";
import { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useOniokoUser } from "@/hooks/useOniokoUser";

export function TherapyAndCoachingModal({
  isOpen,
  onClose,
  conversationId,
}: ModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "7.1",
    "7.2",
    "7.3",
    "7.4.2",
    "7.5",
  ]);
  const { t } = useTranslation();
  const sectionsData: SectionItem[] = [
    {
      id: "7.1",
      title: t("admin.xtm.selection.sections.7.1.title"),
      description: t("admin.xtm.selection.sections.7.1.description"),
    },
    {
      id: "7.2",
      title: t("admin.xtm.selection.sections.7.2.title"),
      description: t("admin.xtm.selection.sections.7.2.description"),
    },
    {
      id: "7.3",
      title: t("admin.xtm.selection.sections.7.3.title"),
      description: t("admin.xtm.selection.sections.7.3.description"),
    },
    {
      id: "7.4.2",
      title: t("admin.xtm.selection.sections.7.4.2.title"),
      description: t("workflows.therapy.sections.fifth.description"),
    },

    {
      id: "7.5",
      title: t("admin.xtm.selection.sections.7.5.title"),
      description: t("admin.xtm.selection.sections.7.5.description"),
    },
  ];
  const DEFAULT_PERSONA: ConversationPersona = "salesperson";
  const [persona, setPersona] = useState<ConversationPersona>(DEFAULT_PERSONA);
  const navigate = useNavigate();
  const { isSuperAdmin } = useOniokoUser();

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };

  const role = useAuthStore((s) => s.role);

  const handleViewSelected = async () => {
    if (!conversationId) {
      console.warn("No session ID provided to the modal for navigation.");
      return;
    }
    const r = role ?? (await getUserRoleCached());
    const sectionsQuery = selectedSections.join(",");
    if (r === "admin") {
      navigate(
        `/admin-dashboard/workflows/therapy-and-coaching/session/${conversationId}?sections=${sectionsQuery}`
      );
    } else {
      navigate(
        `/student-dashboard/workflows/therapy-and-coaching/session/${conversationId}?sections=${sectionsQuery}`
      );
    }
    onClose();
  };

  return (
    <GenericSectionsModal
      open={isOpen}
      onOpenChange={onClose}
      sections={sectionsData}
      selected={selectedSections}
      onToggle={handleCheckboxChange}
      onCancel={onClose}
      onConfirm={handleViewSelected}
      confirmLabel={t(
        "admin.xtm.selection.confirmLabel",
        `View Selected Sections(${selectedSections.length})`,
        { count: selectedSections.length }
      )}
      title={t("workflows.therapy.title", "Therapy and Coaching")}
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
