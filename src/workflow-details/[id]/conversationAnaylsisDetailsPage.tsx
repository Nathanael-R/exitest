import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { ConversationDetailContent } from "@/components/conversation-analysis/ConversationDetailContent";
import { ManageConversationPageSectionsModal } from "@/components/conversation-analysis/ManageConversationPageSectionsModal";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { HelpCircle } from "lucide-react";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { useOniokoUser } from "@/hooks/useOniokoUser";

export default function ConversationAnalysisDetailsPage() {
  const { t } = useTranslation();
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");
  const DEFAULT_PERSONA: ConversationPersona = "salesperson";
  const hasAutoStartedRef = useRef(false);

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
  const { isSuperAdmin, oniokoUser, updateUser, isLoading } = useOniokoUser();

  const walkthroughSteps = useMemo(
    () => [
      {
        intro:
          "Welcome to the Conversation Analysis! This detailed view provides insights into the conversation's emotional dynamics, needs, and protocol adherence.",
        element: '[data-tour="conversation-video"]',
      },
      ...(isSuperAdmin
        ? [
            {
              intro:
                "As a super admin, you can switch personas to tailor the analysis based on different conversation contexts (coach, speaker, CEO, salesperson).",
              element: '[data-tour="persona-selector"]',
            },
          ]
        : []),
      {
        intro:
          "Watch the session video to understand the conversational context and flow.",
        element: '[data-tour="conversation-video"]',
      },
      {
        intro:
          "View emotional highlights throughout the conversation. This chart tracks emotional intensity and types over time.",
        element: '[data-tour="section-2.2"]',
      },
      {
        intro:
          "💡 Look for the 'More Info' buttons throughout the page! They provide detailed explanations of each analysis component.",
        element: '[data-tour="more-info-button"]',
      },
      {
        intro:
          "Explore identified needs, objections, and ideas from the conversation. This helps understand what the speaker wants and their concerns.",
        element: '[data-tour="section-2.3"]',
      },
      {
        intro:
          "Get AI-generated follow-up recommendations tailored to the conversation. These suggestions help continue the dialogue effectively.",
        element: '[data-tour="section-2.4"]',
      },
      {
        intro:
          "Review protocol adherence analysis. This shows how well communication guidelines and best practices were followed.",
        element: '[data-tour="section-2.5"]',
      },
    ],
    [isSuperAdmin]
  );

  const { start } = useWalkthrough({
    steps: walkthroughSteps,
    onComplete: () => {
      if (updateUser) {
        updateUser({ hasCompletedConversationAnalysisTour: true });
      }
    },
    onExit: () => {
      if (updateUser) {
        updateUser({ hasCompletedConversationAnalysisTour: true });
      }
    },
  });

  // Auto-start on first visit
  useEffect(() => {
    // Wait for user data to load
    if (isLoading) return;

    // Prevent re-triggers
    if (hasAutoStartedRef.current) return;

    // Only start if user hasn't completed tour
    if (oniokoUser && !oniokoUser.hasCompletedConversationAnalysisTour) {
      hasAutoStartedRef.current = true;
      if (updateUser) {
        updateUser({ hasCompletedConversationAnalysisTour: true });
      }
      const timer = setTimeout(() => {
        start();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, oniokoUser, updateUser, start]);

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
            onClick={() => start()}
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
