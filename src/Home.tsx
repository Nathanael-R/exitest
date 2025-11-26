import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import PageBreadcrumb from "./components/ui/page-breadcrumb";

export default function OverviewDashboardPage() {
  const { t } = useTranslation();
  // const ObservationTranscription = [
  //   {
  //     id: "observation-transcription",
  //     title: t("home.sections.observation.title"),
  //     subtitle: t("home.sections.observation.subtitle"),
  //     workflows: [
  //       { id: "1.1", text: t("home.sections.observation.workflows.t1") },
  //       { id: "1.2", text: t("home.sections.observation.workflows.t2") },
  //       { id: "1.3", text: t("home.sections.observation.workflows.t3") },
  //       { id: "1.4", text: t("home.sections.observation.workflows.t4") },
  //       { id: "1.5", text: t("home.sections.observation.workflows.t5") }
  //     ],
  //     imageSrc: "/one.png",
  //     viewLink: "/admin-dashboard/workflows/observation-transcription"
  //   }
  // ];
  const ConversationAnalysis = [
    {
      id: "conversation-analysis",
      title: t("home.sections.conversation.title"),
      //subtitle: t("home.sections.conversation.subtitle"),
      workflows: [
        { id: "2.1", text: t("home.sections.conversation.workflows.t1") },
        { id: "2.2", text: t("home.sections.conversation.workflows.t2") },
        { id: "2.3", text: t("home.sections.conversation.workflows.t3") },
        { id: "2.4", text: t("home.sections.conversation.workflows.t4") },
        { id: "2.5", text: t("home.sections.conversation.workflows.t5") }
      ],
      imageSrc: "/two.png",
      viewLink: "/student-dashboard/workflows/conversation-analysis"
    }
  ];
  // const CrmIntegration = [
  //   {
  //     id: "crm-integration",
  //     title: t("home.sections.crm.title"),
  //     subtitle: t("home.sections.crm.subtitle"),
  //     workflows: [
  //       { id: "3.1", text: t("home.sections.crm.workflows.t1") },
  //       { id: "3.2", text: t("home.sections.crm.workflows.t2") },
  //       { id: "3.3", text: t("home.sections.crm.workflows.t3") },
  //       { id: "3.4", text: t("home.sections.crm.workflows.t4") },
  //       { id: "3.5", text: t("home.sections.crm.workflows.t5") }
  //     ],
  //     imageSrc: "/one.png",
  //     viewLink: "/student-dashboard/workflows/crm-integration"
  //   }
  // ];
  // const SalesObjection = [
  //   {
  //     id: "sales-objection",
  //     title: t("home.sections.sales.title"),
  //     subtitle: t("home.sections.sales.subtitle"),
  //     workflows: [
  //       { id: "4.1", text: t("home.sections.sales.workflows.t1") },
  //       { id: "4.2", text: t("home.sections.sales.workflows.t2") },
  //       { id: "4.3", text: t("home.sections.sales.workflows.t3") },
  //       { id: "4.4", text: t("home.sections.sales.workflows.t4") }
  //     ],
  //     imageSrc: "/one.png",
  //     viewLink: "/student-dashboard/workflows/sales-objections"
  //   }
  // ];
  // TrainingLearning section is defined above with translations
  // const StrategicDecision = [
  //   {
  //     id: "strategic-decision",
  //     title: "Strategic Decision Support",
  //     subtitle: "INSIGHTS TO HELP LEADERSHIP OR TEAM-BASED DECISIONS.",
  //     workflows: [{ id: "5.1", text: "Mood Analysis of Participants" }],
  //     imageSrc: "/one.png",
  // viewLink: "/admin-dashboard/workflows/strategic-decision",
  //   },
  // ];
  // const UxProductFeedback = [
  //   {
  //     id: "ux-product-feedback",
  //     title: "UX & Product Feedback",
  //     subtitle: "VISUAL - EMOTIONAL CUES TO IMPROVE PRODUCT DESIGN",
  //     workflows: [
  //       { id: "1.1", text: "Body Language (used for posture insight)" },
  //       { id: "1.2", text: "Emotion (metrics can flag frustration or flow)" },
  //       {
  //         id: "1.3",
  //         text: "Object Recognition (e.g. interacting with UI elements)",
  //       },
  //       {
  //         id: "1.4 / 2.1",
  //         text: "Summarization of behavior can apply to UX feedback",
  //       },
  //       {
  //         id: "2.2",
  //         text: "Emotional Highlights (used to detect friction points)",
  //       },
  //     ],
  //     imageSrc: "/two.png",
  // viewLink: "/admin-dashboard/workflows/ux-product-feedback",
  //   },
  // ];
  const TherapyCoaching = [
    {
      id: "therapy-coaching",
      title: t("workflows.therapy.title"),
      //subtitle: t("workflows.therapy.subtitle"),
      workflows: [
        { id: "7.1", text: t("workflows.therapy.sections.first.title") },
        { id: "7.2", text: t("workflows.therapy.sections.second.title") },
        { id: "7.3", text: t("workflows.therapy.sections.third.title") },
        // { id: "7.4.1", text: t("workflows.therapy.sections.fourth.title") },
        { id: "7.4.2", text: t("workflows.therapy.sections.fifth.title") },
      ],
      imageSrc: "/one.png",
  viewLink: "/student-dashboard/workflows/therapy-and-coaching",
    },
  ];

  // const TrainingLearning = [
  //   {
  //     id: "training-learning",
  //     title: t("home.sections.training.title"),
  //     subtitle: t("home.sections.training.subtitle"),
  //     workflows: [
  //       { id: "1.1", text: t("home.sections.training.workflows.t1") },
  //       { id: "1.2", text: t("home.sections.training.workflows.t2") },
  //       { id: "2.3", text: t("home.sections.training.workflows.t3") },
  //       { id: "4.5", text: t("home.sections.training.workflows.t4") }
  //     ],
  //     imageSrc: "/two.png",
  //     viewLink: "/student-dashboard/workflows/training-and-learning"
  //   }
  // ];

  const ExtendedTruthMatrix = [
    {
      id: "extended-truth-matrix",
      title: "Extended Truth Matrix",
      //subtitle: t("home.sections.extended.subtitle"),
      workflows: [
        { id: "-", text: t("admin.xtm.sections.deceptionProbability", "Deception Probability") },
        { id: "-", text: t("admin.xtm.sections.hiddenEmotions.title", "Hidden Emotions") },
        { id: "-", text: t("admin.xtm.sections.stressConfidence", "Stress/Confidence Dynamics") },
        { id: "-", text: t("admin.xtm.sections.objectionAuthenticity", "Objection Authenticity") }
      ],
      imageSrc: "/two.png",
      viewLink: "/student-dashboard/workflows/extended-truth-matrix"
    }
  ];
  const allSections = [
    ...ConversationAnalysis,
    //...CrmIntegration,
    //...SalesObjection,
    ...TherapyCoaching,
    //...TrainingLearning,
    ...ExtendedTruthMatrix
  ];

  return (
    <div
      className="relative w-full px-5 md:py-12 min-h-screen"
    >
      <div className="max-w-7xl mx-auto w-full space-y-6">
        <PageBreadcrumb pageName={t("home.breadcrumb")} pageHref="/" />
        <h1 className="text-2xl font-bold text-white">{t("home.pageTitle")}</h1>

        {allSections.map((section, index) => (
          <div
            key={section.id}
            // className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center ${index % 2 === 1 ? "md:grid-flow-col-dense" : "py-8 md:py-12"
            //   }`}
          >
            <div
              className={`relative rounded-xl overflow-hidden ${index % 2 === 1 ? "md:order-2" : ""
                }`}
            >
              {/* <motion.img
                src={section.imageSrc || "/placeholder.svg"}
                alt={section.title}
                width={600} // Increased width for better display
                height={400} // Increased height for better display
                className="w-full h-full object-cover rounded-xl shadow-lg"
                // style={{
                //   boxShadow: "0 0 20px rgba(212, 175, 55, 0.5), 0 0 40px rgba(212, 175, 55, 0.2)",
                //   filter: "drop-shadow(0 0 10px rgba(212, 175, 55, 0.3))",
                // }}
                initial={{ scale: 1 }}
                animate={{
                  scale: [1, 1.01, 1], // Subtle scale bounce
                  y: [0, -2, 0], // Subtle vertical bounce
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.05 }}
              /> */}
            </div>
            <div
              className={`space-y-5 pb-6 sm:pb-8 ${index % 2 === 1 ? "md:order-1" : ""
                }`}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-tight tracking-[-0.02em] text-[#D4AF37]">
                {section.title}
              </h2>

              {/* <p className="text-sm font-bold text-white/70 uppercase tracking-wider">
                {section.subtitle}
              </p> */}
              <ul className="space-y-2 text-white/90 text-sm leading-relaxed">
                {section.workflows.map((workflow: { id: string; text: string }) => (
                  <li key={workflow.id} className="flex">
                    <span className="font-bold text-white/90 mr-2">
                      {workflow.id}
                    </span>
                    <span>{workflow.text}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link to={section.viewLink}>
                  <Button
                    variant="outline"
                    className="w-[84px] h-[38px] bg-white border-gray-300 text-gray-700 font-bold hover:bg-gray-100 hover:border-gray-400 px-4 py-3 text-sm  transition-colors duration-200 flex items-center justify-center rounded-[6px]"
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