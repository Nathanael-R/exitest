import GenericSectionsModal, { SectionItem } from "@/components/ui/generic-sections-modal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";
import { ModalProps } from "../../types/modal-props";

const sectionsData: SectionItem[] = [
  {
    id: "6.1",
    title: "Gaze & Posture During Product Interaction",
    description:
      "Track where users look and how they position themselves while interacting with a product. Useful for spotting areas of high interest",
  },
  {
    id: "6.2",
    title: "Real-Time Frustration or Flow Detection",
    description:
      "Detects moments of frustration, confusion or deep engagement as they happen by combining emotional, vocal and behavioral cues.",
  },
  {
    id: "6.3",
    title: "Combine Visual + Verbal Feedback",
    description:
      "Manage what the user says with how they act and look, enabling detection of contradictors or confirmation between verbal feedback and non-verbal cues.",
  },

  {
    id: "6.4",
    title: "Time-Based UX Response Mapping",
    description:
      "Breaks the session into timed segments and scores each based on aggregated emotional, verbal and behavioral signals",
  },
];

export function UXProductFeedbackModal({
  isOpen,
  onClose,
  conversationId,
}: ModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "6.1",
    "6.2",
    "6.3",
    "6.4",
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
      navigate(`${base}/workflows/ux-product-feedback/session/${conversationId}?sections=${sectionsQuery}`);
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
