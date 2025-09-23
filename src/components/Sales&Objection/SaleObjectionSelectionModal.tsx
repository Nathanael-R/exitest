import GenericSectionsModal, { SectionItem } from "@/components/ui/generic-sections-modal"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/lib/authStore"

interface SaleObjectionSelectionModalProps {
  isOpen: boolean
  onClose: () => void
  saleId: string | null // Now accepts the session ID
}

const sectionsData: SectionItem[] = [
  {
    id: "4.1",
    title: " Real-Time Detection of Buying Signals",
    description: "View a timeline of signals like smiles, nods, or tone shifts that indicate buyer interest during the conversation.",
  },
  {
    id: "4.3",
    title: "Post-Call Analysis of Objections",
    description: "Explore points of friction by comparing what was said with how it was said, using tone and facial mismatch detection.",
  },
  {
    id: "4.4",
    title: "Personalized Follow-Up Flows",
    description: "See suggested follow-up sequences tailored to the persona, objections, and emotional profile of each contact.",
  },
]

export function SaleObjectionSelectionModal({ isOpen, onClose, saleId }: SaleObjectionSelectionModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>(["4.1", "4.3", "4.4"]) // Default selected as per screenshot
  const navigate = useNavigate()

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    )
  }

  const handleViewSelected = () => {
    if (saleId) {
      const sectionsQuery = selectedSections.join(",")
      const role = useAuthStore.getState().role
      const base = role === "admin" ? "/admin-dashboard" : "/student-dashboard"
      navigate(`${base}/workflows/sales-objections/session/${saleId}?sections=${sectionsQuery}`)
      onClose()
    } else {
      // Handle case where conversationId is null (e.g., show an error or prevent navigation)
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
      title="Sales Objection Analysis and Summary"
      subtitle="Select sections to display, You can add more later"
      dialogClassName="sm:max-w-[900px]"
    />
  )
}
