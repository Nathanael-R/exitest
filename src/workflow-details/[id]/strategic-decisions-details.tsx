import StrategicDecisionDashboard from "@/components/strategic-decision/strategic-decision-page";
import { Button } from "@/components/ui/button";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import { ManageTherapySectionModal } from "@/components/ui/therapy-and-couching/manageTherapySectionModal";
import { ChevronRight, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";

export default function StrategicDecisionsDetails() {
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");

  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);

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
      className="relative w-full min-h-screen"
    >
      <div className="p-6 md:p-10 space-y-6">
        <div className="flex items-center justify-between mb-8">
          <PageBreadcrumb
            conversationId={conversationId}
            pageName="Strategic Decision Support"
            pageHref="/workflows/strategic-decision-support"
            sessionLabel="Session"
          />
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
      <ManageTherapySectionModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  );
}
