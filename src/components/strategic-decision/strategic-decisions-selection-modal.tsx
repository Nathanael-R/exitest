import GenericSectionsModal, { SectionItem } from "@/components/ui/generic-sections-modal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";
import { ModalProps } from "../../types/modal-props";

const sectionsData: SectionItem[] = [
  {
    id: "5.1",
    title: "Mood Tracking Across Group Sessions",
    description:
      "View a visual breakdown of group sentiment over time, highlighting emotional shifts during key moments in meetings or discussions.",
  },
  {
    id: "5.2",
    title: "Detection of Hidden Resistance or Agreement",
    description:
      "Explore subtle signals of disagreement or support, such as hesitation, facial cues or passive gestures that might not have been voiced.",
  },
  {
    id: "5.3",
    title: "Executive Summary with Emotional Context",
    description:
      "Access meeting summaries that not only capture what was said, but also how participants felt during major decisions or turning points.",
  },

  {
    id: "5.4",
    title: "Idea Response Simulation and Impact Forecasting",
    description:
      "See how participants are likely to respond to new proposals based on previous emotional data, helping forecast alignment or pushback.",
  },
];

export function StrategicDecisionSelectionModal({
  isOpen,
  onClose,
  conversationId,
}: ModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "5.1",
    "5.2",
    "5.3",
    "5.4",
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
      navigate(`${base}/workflows/strategic-decision/session/${conversationId}?sections=${sectionsQuery}`);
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
      title="Strategic Decision Making"
      subtitle="Select sections to display, You can add more later"
    />
  );
}
