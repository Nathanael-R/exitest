import StrategicDecisionDashboard from "@/components/strategic-decision/strategic-decision-page";
import { Button } from "@/components/ui/button";
import { ManageTherapySectionModal } from "@/components/ui/therapy-and-couching/manageTherapySectionModal";
import { ChevronRight, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";

export default function StrategicDecisionsDetails() {
  const { conversationId } = useParams<{ conversationId: string }>();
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
      className="relative w-full min-h-screen bg-[url(/bg.png)] bg-black/80 bg-blend-overlay bg-cover bg-center bg-no-repeat"
    >
      <div className="relative z-10">
        <div className="p-6 md:p-10">
          <header className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:underline">
              Overview
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              to="/workflows/therapy-and-couching"
              className="hover:underline"
            >
              Sessions
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="font-medium">{conversationId?.replace(/_/g, " ")}</span>
          </header>

          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">Strategic Decision Support</h1>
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
          <StrategicDecisionDashboard conversationId={conversationId} selectedSections={currentVisibleSections} />

        </div>
      </div>
      <ManageTherapySectionModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  );
}
