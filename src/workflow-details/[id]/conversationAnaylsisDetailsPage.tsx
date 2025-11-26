import { ConversationDetailContent } from "@/components/conversation-analysis/ConversationDetailContent"
import { ManageConversationPageSectionsModal } from "@/components/conversation-analysis/ManageConversationPageSectionsModal"
import PageBreadcrumb from "@/components/ui/page-breadcrumb"
import { useTranslation } from "react-i18next"
import { useCallback, useEffect, useState } from 'react'
import { useParams, useSearchParams } from "react-router-dom"
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers"

export default function ConversationAnalysisDetailsPage() {
  const { t } = useTranslation();
  const { conversationId } = useParams<{ conversationId: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialSectionsParam = searchParams.get('sections')
  const DEFAULT_PERSONA: ConversationPersona = "salesperson"

  const parsePersonaParam = useCallback(
    (params: URLSearchParams): ConversationPersona => {
      const raw = params.get('persona')?.toLowerCase();
      switch (raw) {
        case 'coach':
        case 'speaker':
          return raw;
        case 'ceo':
          return 'CEO';
        case 'salesperson':
        case 'sales':
          return 'salesperson';
        default:
          return DEFAULT_PERSONA;
      }
    },
    [DEFAULT_PERSONA]
  )

  // State to manage currently visible sections
  const [currentVisibleSections, setCurrentVisibleSections] = useState<string[]>(
    initialSectionsParam ? initialSectionsParam.split(",") : []
  )
  const [isManageModalOpen, setIsManageModalOpen] = useState(false)
  const [persona, setPersona] = useState<ConversationPersona>(() => parsePersonaParam(searchParams))

  // Update currentVisibleSections if URL search params change (e.g., direct link with different sections)
  useEffect(() => {
    const newSectionsParam = searchParams.get('sections');
    const newSections = newSectionsParam ? newSectionsParam.split(",") : [];
    if (JSON.stringify(newSections) !== JSON.stringify(currentVisibleSections)) {
      setCurrentVisibleSections(newSections);
    }
  }, [searchParams, currentVisibleSections]);

  useEffect(() => {
    const paramPersona = parsePersonaParam(searchParams);
    if (paramPersona !== persona) {
      setPersona(paramPersona);
    }
  }, [searchParams, parsePersonaParam, persona]);

  const handlePersonaChange = useCallback(
    (nextPersona: ConversationPersona) => {
      setPersona(nextPersona);
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('persona', nextPersona);
      if (currentVisibleSections.length > 0) {
        nextParams.set('sections', currentVisibleSections.join(','));
      }
      setSearchParams(nextParams);
    },
    [searchParams, setSearchParams, currentVisibleSections]
  );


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
          persona={persona}
          onPersonaChange={handlePersonaChange}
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
