import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import TherapyDetailContent from "@/components/ui/therapy-and-couching/TherapyDetailsContent";
import { ManageTherapySectionModal } from "@/components/ui/therapy-and-couching/manageTherapySectionModal";
import { Button } from "@/components/ui/button";
import { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";
import { HelpCircle } from "lucide-react";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { useOniokoUser } from "@/hooks/useOniokoUser";

export default function TherapyDetailPage() {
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
          "Welcome to the Therapy & Coaching analysis! This comprehensive view shows emotional insights and therapeutic recommendations for the session.",
        element: '[data-tour="therapy-video"]',
      },
      ...(isSuperAdmin
        ? [
            {
              intro:
                "As a super admin, you can switch between different personas to see how the analysis changes based on the conversation context (coach, speaker, CEO, salesperson).",
              element: '[data-tour="persona-selector"]',
            },
          ]
        : []),
      {
        intro:
          "Watch the session video to see the conversation context. This helps you understand the emotional patterns in real-time.",
        element: '[data-tour="therapy-video"]',
      },
      {
        intro:
          "Track stress and anxiety levels throughout the conversation. This chart helps identify moments of tension and emotional difficulty.",
        element: '[data-tour="section-7.1"]',
      },
      {
        intro:
          "💡 Look for the pulsing 'More Info' buttons on each chart! They provide detailed explanations of what each analysis means.",
        element: '[data-tour="more-info-button"]',
      },
      {
        intro:
          "See emotional patterns and trends over the course of the session. This reveals recurring emotional states and transitions.",
        element: '[data-tour="section-7.2"]',
      },
      {
        intro:
          "Monitor long-term emotional progress across multiple sessions. This helps track therapeutic improvement over time.",
        element: '[data-tour="section-7.3"]',
      },
      {
        intro:
          "Review how the avatar/therapist responded at different moments. This shows the quality and timing of interventions.",
        element: '[data-tour="section-7.4.1"]',
      },
      {
        intro:
          "Get AI-generated prompt suggestions to improve coaching effectiveness. These are personalized to the selected persona.",
        element: '[data-tour="section-7.4"]',
      },
      {
        intro:
          "Analyze emotional intensity variations throughout the session. Higher intensities indicate stronger emotional experiences.",
        element: '[data-tour="section-7.5"]',
      },
    ],
    [isSuperAdmin]
  );

  const { start } = useWalkthrough({
    steps: walkthroughSteps,
    onComplete: () => {
      if (updateUser) {
        updateUser({ hasCompletedTherapyDetailsTour: true });
      }
    },
    onExit: () => {
      if (updateUser) {
        updateUser({ hasCompletedTherapyDetailsTour: true });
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
    if (oniokoUser && !oniokoUser.hasCompletedTherapyDetailsTour) {
      hasAutoStartedRef.current = true;
      if (updateUser) {
        updateUser({ hasCompletedTherapyDetailsTour: true });
      }
      const timer = setTimeout(() => {
        start();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, oniokoUser, updateUser, start]);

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
            onClick={() => start()}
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
