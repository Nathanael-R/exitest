import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import TherapyDetailContent from "@/components/ui/therapy-and-couching/TherapyDetailsContent";
import { ManageTherapySectionModal } from "@/components/ui/therapy-and-couching/manageTherapySectionModal";
import { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";

export default function TherapyDetailPage() {
  const { t } = useTranslation();
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");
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
  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [persona, setPersona] = useState<ConversationPersona>(() => parsePersonaParam(searchParams))

  useEffect(() => {
    const newSectionsParam = searchParams.get("sections");
    const newSections = newSectionsParam ? newSectionsParam.split(",") : [];
    if (
      JSON.stringify(newSections) !== JSON.stringify(currentVisibleSections)
    ) {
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
      <div className="p-3 md:p-10 space-y-6">
        <PageBreadcrumb
          conversationId={conversationId}
          pageName={t("workflows.therapy.title")}
          pageHref="/workflows/therapy-and-coaching"
          sessionLabel={t("admin.xtm.sessionLabel", "Session")}
        />
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">{t("workflows.therapy.title")}</h1>
        </div>
        <TherapyDetailContent
          persona={persona}
          onPersonaChange={handlePersonaChange}
        />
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
