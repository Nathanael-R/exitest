import GenericSectionsModal, {
    SectionItem,
} from "@/components/ui/generic-sections-modal";
import { ModalProps } from "@/types/modal-props";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const sectionsData: SectionItem[] = [
   {
        id: "8.1",
        title: "Deception Probability",
        description: "Identifies signs of stress, anxiety, or defensive reactions during a session using posture, expression, vocal tone, and speech cues.",
      },
      {
        id: "8.2",
        title: "Hidden Emotions",
        description: "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
      },
      {
        id: "8.3",
        title: "Stress/Confidence Dynamics",
        description: "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity. ",
      },
];

export function ExtendedTruthModal({
  isOpen,
  onClose,
  conversationId,
}: ModalProps) {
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
      navigate(`/admin-dashboard/workflows/extended-truth-matrix/session/${conversationId}?sections=${sectionsQuery}`);
      onClose();
    } else {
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
      confirmLabel={`View Selected Sections(${selectedSections.length})`}
      title="Extended Truth Matrix"
      subtitle="Select sections to display, You can add more later"
    />
  );
}
