import GenericSectionsModal, {
  SectionItem,
} from "@/components/ui/generic-sections-modal";
import { ModalProps } from "@/types/modal-props";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/lib/authStore";

const sectionsData: SectionItem[] = [
   {
        id: "8.1",
        title: "admin.xtm.sections.deceptionProbability",
        description: "admin.xtm.sections.deceptionProbabilityDesc",
      },
      {
        id: "8.2",
        title: "admin.xtm.sections.hiddenEmotions",
        description: "admin.xtm.sections.hiddenEmotionsDesc",
      },
      {
        id: "8.3",
        title: "admin.xtm.sections.stressConfidence",
        description: "admin.xtm.sections.stressConfidenceDesc",
      },
];

export function ExtendedTruthModal({
  isOpen,
  onClose,
  conversationId,
}: ModalProps) {
  const { t } = useTranslation();
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "8.1",
    "8.2",
    "8.3",
  ]);
  const navigate = useNavigate();

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };

  const handleViewSelected = () => {
    if (conversationId) {
      const sectionsQuery = selectedSections.join(",");
      const role = useAuthStore.getState().role;
      const base = role === "admin" ? "/admin-dashboard" : "/student-dashboard";
      navigate(`${base}/workflows/extended-truth-matrix/session/${conversationId}?sections=${sectionsQuery}`);
      onClose();
    } else {
      console.warn("No session ID provided to the modal for navigation.");
    }
  };

  return (
    <GenericSectionsModal
      open={isOpen}
      onOpenChange={onClose}
      sections={sectionsData.map(s => ({ ...s, title: t(String(s.title)), description: t(String(s.description)) }))}
      selected={selectedSections}
      onToggle={handleCheckboxChange}
      onCancel={onClose}
      onConfirm={handleViewSelected}
      confirmLabel={t("admin.xtm.viewSelected", { count: selectedSections.length })}
      title={t("admin.xtm.title")}
      subtitle={t("admin.xtm.selectSections")}
    />
  );
}
