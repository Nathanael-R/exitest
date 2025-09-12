import { ConversationDetailContent } from "@/components/conversation-analysis/ConversationDetailContent"
import { ManageConversationPageSectionsModal } from "@/components/conversation-analysis/ManageConversationPageSectionsModal"
import { Button } from "@/components/ui/button"
import PageBreadcrumb from "@/components/ui/page-breadcrumb"
import { ChevronRight, SlidersHorizontal } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from "react-router-dom"

export default function ConversationAnalysisDetailsPage() {
  const { conversationId } = useParams<{ conversationId: string }>()
  const [searchParams] = useSearchParams()
  const initialSectionsParam = searchParams.get('sections')

  // State to manage currently visible sections
  const [currentVisibleSections, setCurrentVisibleSections] = useState<string[]>(
    initialSectionsParam ? initialSectionsParam.split(",") : []
  )
  const [isManageModalOpen, setIsManageModalOpen] = useState(false)

  // Update currentVisibleSections if URL search params change (e.g., direct link with different sections)
  useEffect(() => {
    const newSectionsParam = searchParams.get('sections');
    const newSections = newSectionsParam ? newSectionsParam.split(",") : [];
    if (JSON.stringify(newSections) !== JSON.stringify(currentVisibleSections)) {
      setCurrentVisibleSections(newSections);
    }
  }, [searchParams]);


  return (
    <div className="relative w-full min-h-screen">
      <div className="p-6 md:p-10 space-y-6">
        <PageBreadcrumb
          conversationId={conversationId}
          pageName="Conversation Analysis and Summary"
          pageHref="/workflows/conversation-analysis"
          sessionLabel="Session"
        />
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Conversation Analysis and Summary</h1>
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

        <ConversationDetailContent
          selectedSections={currentVisibleSections}
          conversationId={conversationId}
        />
      </div>
      <ManageConversationPageSectionsModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  )
}
