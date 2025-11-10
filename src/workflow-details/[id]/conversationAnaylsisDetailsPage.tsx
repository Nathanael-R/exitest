import { ConversationDetailContent } from "@/components/conversation-analysis/ConversationDetailContent"
import { ManageConversationPageSectionsModal } from "@/components/conversation-analysis/ManageConversationPageSectionsModal"
import PageBreadcrumb from "@/components/ui/page-breadcrumb"
import { useTranslation } from "react-i18next"
import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from "react-router-dom"

export default function ConversationAnalysisDetailsPage() {
  const { t } = useTranslation();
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
  }, [searchParams, currentVisibleSections]);


  return (
    <div className="relative w-full min-h-screen">
      <div className="p-2 md:p-10 space-y-6">
        <PageBreadcrumb
          conversationId={conversationId}
          pageName={t("admin.xtm.selection.sections.2.5.title")}
          pageHref="/workflows/conversation-analysis"
          sessionLabel={t("admin.xtm.sessionLabel", "Session")}
        />
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">{t("workflows.conversationAnalysis.title")}</h1>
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
