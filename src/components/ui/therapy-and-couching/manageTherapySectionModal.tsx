import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import { useState, useEffect } from "react"

interface ManageContentSectionsModalProps {
  isOpen: boolean
  onClose: () => void
  currentSections: string[]
  onApplyChanges: (newSections: string[]) => void
}

const allContentSections = [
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
      // {
      //   id: "7.4.1",
      //   title: "Real-Time Avatar Reactions During Emotional Peaks",
      //   description: "Triggers pre-set avatar responses during live sessions when emotional spikes are detected.",
      // },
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
]

export function ManageTherapySectionModal({
  isOpen,
  onClose,
  currentSections,
  onApplyChanges,
}: ManageContentSectionsModalProps) {
  const [tempSelectedSections, setTempSelectedSections] = useState<string[]>(currentSections)

  // Update internal state when currentSections prop changes (e.g., modal opens)
  useEffect(() => {
    setTempSelectedSections(currentSections)
  }, [currentSections, isOpen])

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setTempSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    )
  }

  const handleApplyChanges = () => {
    onApplyChanges(tempSelectedSections)
    onClose()
  }

  return (
     <Dialog open={isOpen} onOpenChange={onClose}>
         <DialogContent
           className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto text-white border backdrop-blur-md bg-white/5 border-white/20 mx-2 my-4 md:my-0 w-[calc(100%-1rem)] max-w-full  shadow-2xl rounded-xl"
           style={{ backgroundColor: "#151515" }}
         >
           <DialogHeader
             className="sticky top-0 z-10 pt-6 pb-4 px-6 rounded-t-xl"
             style={{ backgroundColor: "#151515" }}
           >
             <div className="flex justify-between items-center mb-2">
               <DialogTitle className="text-xl">
                 Manage Content Sections
               </DialogTitle>
             </div>
             <p className="text-sm text-gray-400">
               Select which sections to display on this page.
             </p>
           </DialogHeader>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-6 py-4">
             {allContentSections.map((section) => (
               <div
                 key={section.id}
                 className={`flex flex-col items-start space-y-3 border rounded-xl p-4 cursor-pointer transition-all backdrop-blur-sm ${
                   tempSelectedSections.includes(section.id)
                     ? "border-white/30 bg-white/10 shadow-lg"
                     : "border-white/20 hover:border-white/40 hover:bg-white/5"
                 }`}
                 onClick={(e) => {
                   e.stopPropagation();
                   handleCheckboxChange(
                     section.id,
                     !tempSelectedSections.includes(section.id)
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
                     checked={tempSelectedSections.includes(section.id)}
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
                 onClick={handleApplyChanges}
                 className="bg-white text-gray-900 hover:bg-gray-300 flex-1 sm:flex-none"
               >
                 Apply Changes
               </Button>
             </div>
           </DialogFooter>
         </DialogContent>
       </Dialog>
  )
}
