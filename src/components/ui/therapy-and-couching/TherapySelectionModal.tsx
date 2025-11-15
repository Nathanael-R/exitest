import GenericSectionsModal, {
  SectionItem,
} from "@/components/ui/generic-sections-modal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";
import { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useTranslation } from "react-i18next";

interface TherapySelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversationId: string | null; // Now accepts the session ID
}

const sectionsData: SectionItem[] = [
  {
    id: "7.1",
    title: "Detection of Stress, Anxiety, or Defensive Behavior",
    description:
      "Identifies signs of stress, anxiety, or defensive reactions during a session using posture, expression, vocal tone, and speech cues.",
  },
  {
    id: "7.2",
    title: "Mapping Emotional Patterns Throughout a Session",
    description:
      "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
  },
  {
    id: "7.3",
    title: "Long-Term Visual-Emotional Progress Tracking",
    description:
      "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity. ",
  },
  {
    id: "7.4.1",
    title: "Real-Time Avatar Reactions During Emotional Peaks",
    description:
      "Triggers pre-set avatar responses during live sessions when emotional spikes are detected.",
  },
  {
    id: "7.4.2",
    title: "Post-Session Prompt Selection for Therapist",
    description:
      "Generates targeted prompts and follow-up questions for therapists based on emotional and behavioral events recorded in a session.",
  },

  {
    id: "7.5",
    title: "Emotional Intensity Clustering Across Topics",
    description:
      "Calculates average emotional intensity for each, highlighting areas that consistently produce strong emotional responses.",
  },
];

export function TherapySelectionModal({
  isOpen,
  onClose,
  conversationId,
}: TherapySelectionModalProps) {
  const DEFAULT_PERSONA: ConversationPersona = "salesperson";
  const [persona, setPersona] = useState<ConversationPersona>(DEFAULT_PERSONA);
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "7.1",
    "7.2",
    "7.3",
    "7.4.1",
    "7.4.2",
    "7.5",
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
      const role = useAuthStore.getState().role;
      const base = role === "admin" ? "/admin-dashboard" : "/student-dashboard";
      navigate(
        `${base}/workflows/therapy/session/${conversationId}?sections=${sectionsQuery}&persona=${persona}`
      );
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
      confirmDisabled={selectedSections.length === 0}
      confirmLabel={`View Selected Sections(${selectedSections.length})`}
      title="Therapy and Couching"
      subtitle="Select sections to display, You can add more later"
      persona={persona}
      onPersonaChange={setPersona}
      personaDescription={t(
        "conversation.detail.persona.description",
        "Choose a persona to tailor the analysis outcome."
      )}
    />
  );
}
