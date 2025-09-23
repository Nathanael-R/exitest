import GenericSectionsModal, { SectionItem } from "@/components/ui/generic-sections-modal"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/lib/authStore"

interface TrainingSectionModalProps {
  isOpen: boolean
  onClose: () => void
  trainingId: string | null // Now accepts the session ID
}

const sectionsData: SectionItem[] = [
  {
    id: "8.1",
    title: " Real-Time Detection of Buying Signals",
    description: "View a timeline of signals like smiles, nods, or tone shifts that indicate buyer interest during the conversation.",
  },
  {
    id: "8.2",
    title: "Post-Call Analysis of Objections",
    description: "Explore points of friction by comparing what was said with how it was said, using tone and facial mismatch detection.",
  },
  {
    id: "8.3",
    title: "Personalized Follow-Up Flows",
    description: "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact.",
  },

  {
    id: "8.4",
    title: "Personalized Follow-Up Flows",
    description: "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact.",
  },

  {
    id: "8.5",
    title: "Sales-Focused Emotional Calibration",
    description: "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact.",
  },
]

export function TrainingSectionModal({ isOpen, onClose, trainingId }: TrainingSectionModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>(["8.1", "8.2", "8.3", "8.4", "8.5"]) // Default selected as per screenshot
  const navigate = useNavigate()

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    )
  }

  const handleViewSelected = () => {
    if (trainingId) {
      const sectionsQuery = selectedSections.join(",")
      const role = useAuthStore.getState().role
      const base = role === "admin" ? "/admin-dashboard" : "/student-dashboard"
      navigate(`${base}/workflows/training-and-learning/session/${trainingId}?sections=${sectionsQuery}`)
      onClose()
    } else {
      console.warn("No session ID provided to the modal for navigation.")
    }
  }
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
      title="Training and Learning"
      subtitle="Select sections to display, You can add more later"
      dialogClassName="sm:max-w-[900px]"
    />
  )
}
