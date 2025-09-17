import GenericSectionsModal, { SectionItem } from "@/components/ui/generic-sections-modal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface SectionSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversationId: string | null;
}

const sectionsData: SectionItem[] = [
  {
    id: "1.1",
    title: "Body Language Interpretation",
    description:
      "Analyze posture, gestures, and movement patterns to infer levels of engagement, tension, or openness.",
  },
  {
    id: "1.1.1",
    title: "Body language and facial expressions Table",
    description:
      "Analyze posture, gestures, and movement patterns to infer levels of engagement, tension, or openness.",
  },
  {
    id: "1.2",
    title: "Emotion Recognition",
    description:
      "Detect emotional states from facial expressions like happiness, frustration, confusion over time.",
  },
  {
    id: "1.3",
    title: "Object & Environment Awareness",
    description:
      "Identify key objects, tools, or environmental elements present or used during the session.",
  },
  {
    id: "1.4",
    title: "Visual Summaries",
    description:
      "Creates a short, human-readable summary of the user's nonverbal behavior using emotion, posture, and object cues from the session.",
  },
  {
    id: "1.5",
    title: "Screenshot-Based Feedback Tagging",
    description: "Saves tagged screenshots of key emotional or behavioral moments for quick review or analysis.",
  },
];

export function SectionSelectionModal({
  isOpen,
  onClose,
  conversationId,
}: SectionSelectionModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "1.1",
    "1.1.1",
    "1.2",
    "1.3",
    "1.4",
    "1.5",
  ]); // Default selected as per screenshot
  const navigate = useNavigate();

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };

  const handleViewSelected = () => {
    if (conversationId) {
      const sectionsQuery = selectedSections.join(",");
      navigate(`/admin-dashboard/workflows/observation-transcription/session/${conversationId}?sections=${sectionsQuery}`);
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
      confirmLabel={`View Selected Sections(${selectedSections.length})`}
      title="Conversation Analysis and Summary"
      subtitle="Select sections to display, You can add more later"
      dialogClassName="sm:max-w-[900px]"
    />
  );
}
