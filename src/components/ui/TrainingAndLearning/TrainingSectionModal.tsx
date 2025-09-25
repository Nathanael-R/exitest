import GenericSectionsModal, { SectionItem } from "@/components/ui/generic-sections-modal"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/lib/authStore"
import { useTranslation } from "react-i18next"

interface TrainingSectionModalProps {
  isOpen: boolean
  onClose: () => void
  trainingId: string | null // Now accepts the session ID
}

export function TrainingSectionModal({ isOpen, onClose, trainingId }: TrainingSectionModalProps) {
  const { t } = useTranslation()
  const sectionsData: SectionItem[] = [
    {
      id: "8.1",
      title: t("admin.xtm.training.selection.sections.8.1.title", "Real-Time Detection of Buying Signals"),
      description: t(
        "admin.xtm.training.selection.sections.8.1.description",
        "View a timeline of signals like smiles, nods, or tone shifts that indicate buyer interest during the conversation."
      ),
    },
    {
      id: "8.2",
      title: t("admin.xtm.training.selection.sections.8.2.title", "Post-Call Analysis of Objections"),
      description: t(
        "admin.xtm.training.selection.sections.8.2.description",
        "Explore points of friction by comparing what was said with how it was said, using tone and facial mismatch detection."
      ),
    },
    {
      id: "8.3",
      title: t("admin.xtm.training.selection.sections.8.3.title", "Personalized Follow-Up Flows"),
      description: t(
        "admin.xtm.training.selection.sections.8.3.description",
        "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact."
      ),
    },
    {
      id: "8.4",
      title: t("admin.xtm.training.selection.sections.8.4.title", "Personalized Follow-Up Flows"),
      description: t(
        "admin.xtm.training.selection.sections.8.4.description",
        "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact."
      ),
    },
    {
      id: "8.5",
      title: t("admin.xtm.training.selection.sections.8.5.title", "Sales-Focused Emotional Calibration"),
      description: t(
        "admin.xtm.training.selection.sections.8.5.description",
        "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact."
      ),
    },
  ]

  const [selectedSections, setSelectedSections] = useState<string[]>(["8.1", "8.2", "8.3", "8.4", "8.5"]) // Default selected as per screenshot
  const navigate = useNavigate()

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) => (checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)))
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
      confirmLabel={t("admin.xtm.viewSelected", `View Selected Sections(${selectedSections.length})`, { count: selectedSections.length })}
      title={t("admin.xtm.title", "Training and Learning")}
      subtitle={t("admin.xtm.selectSections", "Select sections to display, You can add more later")}
      dialogClassName="sm:max-w-[900px]"
    />
  )
}
