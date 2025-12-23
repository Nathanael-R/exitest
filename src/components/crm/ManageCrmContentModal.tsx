import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { useState, useEffect } from "react";

interface ManageCrmContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSections: string[];
  onApplyChanges: (newSections: string[]) => void;
}

const allContentSections = [
  {
    id: "3.1",
    title: "Lead Scoring Based on Emotions and Content",
    description: "View how emotional tone, objections, and verbal cues contribute to a contact’s lead score and readiness label.",
  },
  {
    id: "3.2",
    title: " CRM Tag Assignment Based on Gestures, Tone, Keywords",
    description: "See which tags were applied during the session and what triggered them, like keywords, tone shifts, or gestures.",
  },
  {
    id: "3.3",
    title: "Persona Mapping Through Visual and Verbal Cues",
    description: "Explore persona traits detected from tone, expressions, and speech patterns to better understand communication style.",
  },
  {
    id: "3.4",
    title: "Contact Status Updates Based on Session Behavior",
    description: "Track CRM status or pipeline changes triggered by key moments like objections or emotional shifts.",
  },

  {
    id: "3.5",
    title: " 3.5 – Triggers for Follow-Up Automations Based on Behavior",
    description: "Check what follow-up actions were triggered based on behavior, and which conditions led to each step.",
  },
];

export function ManageCrmContentModal({
  isOpen,
  onClose,
  currentSections,
  onApplyChanges,
}: ManageCrmContentModalProps) {
  const [tempSelectedSections, setTempSelectedSections] =
    useState<string[]>(currentSections);

  // Update internal state when currentSections prop changes (e.g., modal opens)
  useEffect(() => {
    setTempSelectedSections(currentSections);
  }, [currentSections, isOpen]);

  const handleCheckboxChange = (sectionId: string, checked: boolean) => {
    setTempSelectedSections((prev) =>
      checked ? [...prev, sectionId] : prev.filter((id) => id !== sectionId)
    );
  };

  const handleApplyChanges = () => {
    onApplyChanges(tempSelectedSections);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto text-white border backdrop-blur-md bg-white/1  border-white/20 mx-2 my-4 md:my-0 w-[calc(100%-1rem)] max-w-full shadow-2xl rounded-xl"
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
              className={`flex flex-col items-start space-y-3 border rounded-xl p-4 cursor-pointer transition-all backdrop-blur-xs ${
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
  );
}
