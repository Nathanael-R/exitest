import {
  ChevronRight,
  FilterIcon,
  Settings,
  SlidersHorizontal,
} from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { SessionDetailContent } from "@/components/observation/SessionDetailContent";
import { ManageContentSectionsModal } from "@/components/observation/ManageContentSectionsModal";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";

export default function ObservationDetailPage() {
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
      className="relative w-full min-h-screen"
    >
      <div className="p-6 md:p-10 space-y-6">
        <PageBreadcrumb
          conversationId={conversationId}
          pageName="Observation & Transcription"
          pageHref="/workflows/observation-transcription"
          sessionLabel="Session"
        />

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Observation & Transcription</h1>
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

        <SessionDetailContent
          selectedSections={currentVisibleSections}
          conversationId={conversationId}
        />
      </div>
      <ManageContentSectionsModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  );
}
