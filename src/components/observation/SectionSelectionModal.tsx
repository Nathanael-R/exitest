import GenericSectionsModal, {
  SectionItem,
} from "@/components/ui/generic-sections-modal";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface SectionSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversationId: string | null;
}

export function SectionSelectionModal({
  isOpen,
  onClose,
  conversationId,
}: SectionSelectionModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "1.1",
    "1.1.1",
    "1.2",
    "1.4",
  ]);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const sectionsData: SectionItem[] = [
    {
      id: "1.1",
      title: t("xtm.selection.sections.1.1.title", "Body Language Interpretation"),
      description: t(
        "xtm.selection.sections.1.1.description",
        "Analyze posture, gestures, and movement patterns to infer levels of engagement, tension, or openness."
      ),
    },
    {
      id: "1.1.1",
      title: t(
        "xtm.selection.sections.1.0.title",
        "Body language and facial expressions Table"
      ),
      description: t(
        "xtm.selection.sections.1.0.description",
        "Analyze posture, gestures, and movement patterns to infer levels of engagement, tension, or openness."
      ),
    },
    {
      id: "1.2",
      title: t("xtm.selection.sections.1.2.title", "Emotion Recognition"),
      description: t(
        "xtm.selection.sections.1.2.description",
        "Detect emotional states from facial expressions like happiness, frustration, confusion over time."
      ),
    },
    {
      id: "1.3",
      title: t(
        "xtm.selection.sections.1.3.title",
        "Object & Environment Awareness"
      ),
      description: t(
        "xtm.selection.sections.1.3.description",
        "Identify key objects, tools, or environmental elements present or used during the session."
      ),
    },
    {
      id: "1.4",
      title: t("xtm.selection.sections.1.4.title", "Visual Summaries"),
      description: t(
        "xtm.selection.sections.1.4.description",
        "Creates a short, human-readable summary of the user's nonverbal behavior using emotion, posture, and object cues from the session."
      ),
    },
    {
      id: "1.5",
      title: t(
        "xtm.selection.sections.1.5.title",
        "Screenshot-Based Feedback Tagging"
      ),
      description: t(
        "xtm.selection.sections.1.5.description",
        "Saves tagged screenshots of key emotional or behavioral moments for quick review or analysis."
      ),
    },
  ];
  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };

  const handleViewSelected = () => {
    if (conversationId) {
      const sectionsQuery = selectedSections.join(",");
      navigate(
        `/student-dashboard/workflows/observation-transcription/session/${conversationId}?sections=${sectionsQuery}`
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
      sections={sectionsData}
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
