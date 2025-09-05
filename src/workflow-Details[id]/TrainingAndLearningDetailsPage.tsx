import { ChevronRight, Settings, SlidersHorizontal } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { SessionDetailContent } from "@/components/ui/observation/SessionDetailContent";
import { ManageContentSectionsModal } from "@/components/ui/observation/ManageContentSectionsModal";
import CrmDetailsContent from "@/components/ui/crm/CrmDetailsContent";
import { ManageCrmContentModal } from "@/components/ui/crm/ManageCrmContentModal";
import SaleObjectionDetailsContent from "@/components/ui/Sales&Objection/SaleObjectionDetailsContent";
import { ManageSaleContentModal } from "@/components/ui/Sales&Objection/ManageSaleContentModal";
import { TrainingAndLearningDetailsContent } from "@/components/ui/TrainingAndLearning/TrainingAndLearningDetailsContent";

export default function TrainingAndLearningDetailsPage() {
  const { trainingId } = useParams<{ trainingId: string }>();
  const [searchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");

  // State to manage currently visible sections
  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);

  // Update currentVisibleSections if URL search params change (e.g., direct link with different sections)
  useEffect(() => {
    const newSectionsParam = searchParams.get("sections");
    const newSections = newSectionsParam ? newSectionsParam.split(",") : [];
    if (
      JSON.stringify(newSections) !== JSON.stringify(currentVisibleSections)
    ) {
      setCurrentVisibleSections(newSections);
    }
  }, [searchParams]);

  return (
    <div
      className="relative w-full min-h-scree bg-cover bg-center  bg-no-repeat"
      style={{ backgroundImage: "url(/bg.png)" }}
    >
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent  via-black/60 to-black/90 z-0 pointer-events-none" />
      <div className="relative z-10">
        <div className="p-6 md:p-10">
          <header className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:underline">
              Overview
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/workflows/training-and-learning" className="hover:underline">
              Sessions
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="font-medium">{trainingId?.replace(/_/g, " ")}</span>
          </header>

          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold"> Sales & Objection Handling</h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsManageModalOpen(true)}
              className="text-gray-900 hover:text-gray-700 bg-white"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="sr-only">Manage Sections</span>
            </Button>
          </div>

          <TrainingAndLearningDetailsContent
            selectedSections={currentVisibleSections}
            conversationId={trainingId}
          />
        </div>
      </div>
      <ManageSaleContentModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  );
}
