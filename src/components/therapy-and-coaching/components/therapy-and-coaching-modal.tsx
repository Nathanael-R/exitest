import GenericSectionsModal, {
    SectionItem,
} from "@/components/ui/generic-sections-modal";
import { ModalProps } from "@/types/modal-props";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";

const sectionsData: SectionItem[] = [
   {
        id: "7.1",
        title: "Detection of Stress, Anxiety, or Defensive Behavior",
        description: "Identifies signs of stress, anxiety, or defensive reactions during a session using posture, expression, vocal tone, and speech cues.",
      },
      {
        id: "7.2",
        title: "Mapping Emotional Patterns Throughout a Session",
        description: "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
      },
      {
        id: "7.3",
        title: "Long-Term Visual-Emotional Progress Tracking",
        description: "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity. ",
      },
      {
        id: "7.4.1",
        title: "Real-Time Avatar Reactions During Emotional Peaks",
        description: "Triggers pre-set avatar responses during live sessions when emotional spikes are detected.",
      },
      {
        id: "7.4.2",
        title: "Post-Session Prompt Selection for Therapist",
        description: "Generates targeted prompts and follow-up questions for therapists based on emotional and behavioral events recorded in a session.",
      },
     
      {
        id: "7.5",
        title: "Emotional Intensity Clustering Across Topics",
        description: "Calculates average emotional intensity for each, highlighting areas that consistently produce strong emotional responses.",
      },
];

export function TherapyAndCoachingModal({
  isOpen,
  onClose,
  conversationId,
}: ModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "7.1",
    "7.2",
    "7.3",
    "7.4.1",
    "7.4.2",
    "7.5",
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
      navigate(`${base}/workflows/therapy-and-coaching/session/${conversationId}?sections=${sectionsQuery}`);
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
      title="Therapy and Coaching"
      subtitle="Select sections to display, You can add more later"
    />
  );
}
