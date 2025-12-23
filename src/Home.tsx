import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import PageBreadcrumb from "./components/ui/page-breadcrumb";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { HelpCircle } from "lucide-react";

export default function OverviewDashboardPage() {
  const { t } = useTranslation();

  const ConversationAnalysis = [
    {
      id: "conversation-analysis",
      title: t("home.sections.conversation.title"),
      workflows: [
        { id: "2.1", text: t("home.sections.conversation.workflows.t1") },
        { id: "2.2", text: t("home.sections.conversation.workflows.t2") },
        { id: "2.3", text: t("home.sections.conversation.workflows.t3") },
        { id: "2.4", text: t("home.sections.conversation.workflows.t4") },
        { id: "2.5", text: t("home.sections.conversation.workflows.t5") },
      ],
      imageSrc: "/two.png",
      viewLink: "/student-dashboard/workflows/conversation-analysis",
    },
  ];

  const TherapyCoaching = [
    {
      id: "therapy-coaching",
      title: t("workflows.therapy.title"),
      workflows: [
        { id: "7.1", text: t("workflows.therapy.sections.first.title") },
        { id: "7.2", text: t("workflows.therapy.sections.second.title") },
        { id: "7.3", text: t("workflows.therapy.sections.third.title") },
        { id: "7.4", text: t("workflows.therapy.sections.fifth.title") },
      ],
      imageSrc: "/one.png",
      viewLink: "/student-dashboard/workflows/therapy-and-coaching",
    },
  ];

  const ExtendedTruthMatrix = [
    {
      id: "extended-truth-matrix",
      title: "Extended Truth Matrix",
      workflows: [
        {
          id: "-",
          text: t(
            "admin.xtm.sections.deceptionProbability",
            "Deception Probability"
          ),
        },
        {
          id: "-",
          text: t("admin.xtm.sections.hiddenEmotions.title", "Hidden Emotions"),
        },
        {
          id: "-",
          text: t(
            "admin.xtm.sections.stressConfidence",
            "Stress/Confidence Dynamics"
          ),
        },
        {
          id: "-",
          text: t(
            "admin.xtm.sections.objectionAuthenticity",
            "Objection Authenticity"
          ),
        },
      ],
      imageSrc: "/two.png",
      viewLink: "/student-dashboard/workflows/extended-truth-matrix",
    },
  ];

  const allSections = [
    ...ConversationAnalysis,
    ...TherapyCoaching,
    ...ExtendedTruthMatrix,
  ];

  const { start } = useWalkthrough({
    steps: [
      {
        intro:
          "Welcome to the Workflows Overview! Here you can explore different modules.",
        element: '[data-tour="workflows-title"]',
      },
      {
        intro:
          "Analyze conversations for insights on sentiment, engagement, and more.",
        element: '[data-tour="workflow-card-0"]',
      },
      {
        intro:
          "Access therapy and coaching workflows to support mental health and personal growth.",
        element: '[data-tour="workflow-card-1"]',
      },
      {
        intro:
          "Click 'View' to enter a specific workflow module. The tour will continue there!",
        element: '[data-tour="view-button-0"]',
      },
    ],
  });

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenWorkflowsTour");
    if (!hasSeenTour) {
      // Set flag before starting to prevent race conditions with other components
      localStorage.setItem("hasSeenWorkflowsTour", "true");
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        start();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [start]);

  return (
    <div className="relative w-full px-5 md:py-12 min-h-screen">
      <div className="max-w-7xl mx-auto w-full space-y-6">
        <PageBreadcrumb pageName={t("home.breadcrumb")} pageHref="/" />
        <div className="flex items-center gap-2">
          <h1
            className="text-2xl font-bold text-white"
            data-tour="workflows-title"
          >
            {t("home.pageTitle")}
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

        {allSections.map((section, index) => (
          <div key={section.id} data-tour={`workflow-card-${index}`}>
            <div
              className={`relative rounded-xl overflow-hidden ${
                index % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              {/* Image placeholder */}
            </div>
            <div
              className={`space-y-5 pb-6 sm:pb-8 ${
                index % 2 === 1 ? "md:order-1" : ""
              }`}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-tight tracking-[-0.02em] text-[#D4AF37]">
                {section.title}
              </h2>

              <ul className="space-y-2 text-white/90 text-sm leading-relaxed">
                {section.workflows.map(
                  (workflow: { id: string; text: string }) => (
                    <li key={workflow.id} className="flex">
                      <span className="font-bold text-white/90 mr-2">
                        {workflow.id}
                      </span>
                      <span>{workflow.text}</span>
                    </li>
                  )
                )}
              </ul>
              <div className="pt-4">
                <Link to={section.viewLink}>
                  <Button
                    variant="outline"
                    className="w-[84px] h-[38px] bg-white border-gray-300 text-gray-700 font-bold hover:bg-gray-100 hover:border-gray-400 px-4 py-3 text-sm transition-colors duration-200 flex items-center justify-center rounded-[6px]"
                    data-tour={index === 0 ? "view-button-0" : undefined}
                  >
                    {t("home.viewButton")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
