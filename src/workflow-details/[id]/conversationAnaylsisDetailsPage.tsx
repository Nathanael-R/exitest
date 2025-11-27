import { ConversationDetailContent } from "@/components/conversation-analysis/ConversationDetailContent";
import { ManageConversationPageSectionsModal } from "@/components/conversation-analysis/ManageConversationPageSectionsModal";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { HelpCircle } from "lucide-react";

export default function ConversationAnalysisDetailsPage() {
  const { t } = useTranslation();
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");
  const DEFAULT_PERSONA: ConversationPersona = "salesperson";

  const parsePersonaParam = useCallback(
    (params: URLSearchParams): ConversationPersona => {
      const raw = params.get("persona")?.toLowerCase();
      switch (raw) {
        case "coach":
        case "speaker":
          return raw;
        case "ceo":
          return "CEO";
        case "salesperson":
        case "sales":
          return "salesperson";
        default:
          return DEFAULT_PERSONA;
      }
    },
    [DEFAULT_PERSONA]
  );

  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [persona, setPersona] = useState<ConversationPersona>(() =>
    parsePersonaParam(searchParams)
  );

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
      nextParams.set("persona", nextPersona);
      if (currentVisibleSections.length > 0) {
        nextParams.set("sections", currentVisibleSections.join(","));
      }
      setSearchParams(nextParams);
    },
    [searchParams, setSearchParams, currentVisibleSections]
  );

  const { start } = useWalkthrough({
    steps: [
      {
        intro:
          "Welcome to the session details page! Here you can explore in-depth analysis of this conversation.",
        element: '[data-tour="details-header"]',
      },
      {
        intro:
          "This section shows the detailed analysis and insights for this session.",
        element: '[data-tour="details-content"]',
      },
    ],
  });

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenDetailsPageTour");
    if (!hasSeenTour) {
      start();
      localStorage.setItem("hasSeenDetailsPageTour", "true");
    }
  }, []);

  return (
    <div className="relative w-full min-h-screen">
      <div className="p-2 md:p-10 space-y-6">
        <PageBreadcrumb
          conversationId={conversationId}
          pageName={t("admin.xtm.selection.sections.2.5.title")}
          pageHref="/workflows/conversation-analysis"
          sessionLabel={t("admin.xtm.sessionLabel", "Session")}
          data-tour="details-header"
        />
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">
            {t("workflows.conversationAnalysis.title")}
          </h1>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-white/50 hover:text-white hover:bg-white/10 rounded-full"
            onClick={start}
            title="Start Tour"
          >
            <HelpCircle className="h-5 w-5" />
          </Button>
        </div>

        <div data-tour="details-content">
          <ConversationDetailContent
            selectedSections={currentVisibleSections}
            conversationId={conversationId}
            persona={persona}
            onPersonaChange={handlePersonaChange}
          />
        </div>
      </div>
      <ManageConversationPageSectionsModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  );
}
