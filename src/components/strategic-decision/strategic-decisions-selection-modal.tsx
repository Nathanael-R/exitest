import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ModalProps } from "../../types/modal-props"
const sectionsData = [
  {
    id: "5.1",
    title: "Mood Analysis of Participants",
    description: "Identifies signs of stress, anxiety, or defensive reactions during a session using posture, expression, vocal tone, and speech cues.",
  },
  {
    id: "5.2",
    title: "Feedback Mapping on Strategic Ideas",
    description: "Tracks emotional intensity and type over time to reveal recurring patterns, escalation points, and moments of relief.",
  },
  {
    id: "5.3",
    title: "Simulation of Audience Reaction to Future Decisions",
    description: "Analyzes trends across multiple sessions to measure changes in emotional stability, expressiveness, and topic-related intensity. ",
  },
 
  {
    id: "5.4",
    title: "Extraction of Non-verbal Responses to Concepts",
    description: "Calculates average emotional intensity for each, highlighting areas that consistently produce strong emotional responses.",
  },
]

export function StrategicDecisionSelectionModal({ isOpen, onClose, therapyId }: ModalProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>(["5.1", "5.2", "5.3", "5.4", "5.5"])
  const navigate = useNavigate()

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    )
  }

  const handleViewSelected = () => {
    if (therapyId) {
      const sectionsQuery = selectedSections.join(",")
      navigate(`/strategic-decision/${therapyId}?sections=${sectionsQuery}`)
      onClose()
    } else {
      console.warn("No session ID provided to the modal for navigation.")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent
          className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto text-white border border-white/20 mx-2 my-4 md:my-0 w-[calc(100%-1rem)] max-w-full backdrop-blur-xl shadow-2xl rounded-xl"
        >
          <DialogHeader
            className="sticky top-0 z-10 pt-6 pb-4 px-6 rounded-t-xl"
            style={{ backgroundColor: "#151515" }}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <DialogTitle className="text-xl font-semibold text-white mb-2">
                  Strategic Decision Making
                </DialogTitle>
                <p className="text-sm text-gray-400">
                  You can change this later
                </p>
              </div>
            </div>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-6 py-4">
            {sectionsData.map((section) => (
              <div
                key={section.id}
                className={`flex flex-col items-start space-y-3 border rounded-xl p-4 cursor-pointer transition-all backdrop-blur-xs ${
                  selectedSections.includes(section.id)
                    ? "border-white/30 bg-white/10 shadow-lg"
                    : "border-white/20 hover:border-white/40 hover:bg-white/5"
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCheckboxChange(
                    section.id,
                    !selectedSections.includes(section.id)
                  );
                }}
              >
                <div className="flex items-start justify-between w-full">
                  <div className="flex-1 pr-3">
                    <Label
                      htmlFor={`section-${section.id}`}
                      className="text-base font-medium cursor-pointer text-white leading-tight"
                    >
                      {section.id} – {section.title}
                    </Label>
                    <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                  <Checkbox
                    id={`section-${section.id}`}
                    checked={selectedSections.includes(section.id)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(section.id, !!checked)
                    }
                    className="w-6 h-6 border-gray-500 data-[state=checked]:bg-white data-[state=checked]:text-gray-900 mt-1 rounded-md"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            ))}
          </div>
  
          <DialogFooter
            className="sticky bottom-0 border-t border-white/20 px-6 py-4 mt-4 rounded-b-xl"
            style={{ backgroundColor: "#151515" }}
          >
            <div className="w-full flex flex-col sm:flex-row gap-3 justify-end">
              <Button
                variant="outline"
                onClick={onClose}
                className="bg-white text-gray-900 hover:bg-gray-300 flex-1 sm:flex-none"
              >
                Cancel
              </Button>
              <Button
                onClick={handleViewSelected}
                disabled={selectedSections.length === 0}
                className="bg-white text-gray-900 hover:bg-gray-300 flex-1 sm:flex-none"
              >
                View Selected Sections({selectedSections.length})
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
  )
}
