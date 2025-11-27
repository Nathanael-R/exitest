import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import TherapyDetailContent from "@/components/ui/therapy-and-couching/TherapyDetailsContent";
import { ManageTherapySectionModal } from "@/components/ui/therapy-and-couching/manageTherapySectionModal";
import { Button } from "@/components/ui/button";
import { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { HelpCircle } from "lucide-react";

export default function TherapyDetailPage() {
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
          "Welcome to the Therapy & Coaching analysis page! Explore emotional insights and therapeutic recommendations.",
        element: '[data-tour="therapy-header"]',
      },
      {
        intro:
          "View detailed emotional analysis and coaching insights for this session below.",
        element: '[data-tour="therapy-content"]',
      },
    ],
  });

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenTherapyDetailsTour");
    if (!hasSeenTour) {
      start();
      localStorage.setItem("hasSeenTherapyDetailsTour", "true");
    }
  }, []);

  return (
    <div className="relative w-full min-h-screen">
      <div className="p-3 md:p-10 space-y-6">
        <PageBreadcrumb
          conversationId={conversationId}
          pageName={t("workflows.therapy.title")}
          pageHref="/workflows/therapy-and-coaching"
          sessionLabel={t("admin.xtm.sessionLabel", "Session")}
          data-tour="therapy-header"
        />
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">{t("workflows.therapy.title")}</h1>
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
        <div data-tour="therapy-content">
          <TherapyDetailContent
            persona={persona}
            onPersonaChange={handlePersonaChange}
          />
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
