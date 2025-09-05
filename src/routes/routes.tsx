import type { RouteObject } from "react-router-dom";
import Home from "../Home";
import ConversationDetails from "../conversation/conversationDetailstrash";
import RootLayout from "@/layout/RootLayout";
import ObservationTranscription from "@/workflows/ObservationTranscription";
import ConversationAnalysisAndSummary from "@/workflows/ConversationAnalysis&Summarization";
import ObservationDetailPage from "@/workflow-Details[id]/observationDetailPage";
import ConversationAnalysisDetailsPage from "@/workflow-Details[id]/conversationAnaylsisDetailsPage";
import TherapyAndCouching from "@/workflows/TherapyAndCouching";
import TherapyDetailPage from "@/workflow-Details[id]/therapyDetailsPage";
import CRMIntegration from "@/workflows/CRMIntegration";
import CrmDetailsPage from "@/workflow-Details[id]/crmDetailsPage";
import SalesObjection from "@/workflows/Sales&Objection";
import SaleObjectionDetailsPage from "@/workflow-Details[id]/SaleObjectionDetailsPage";
import TrainingAndLearning from "@/workflows/TrainingAndLearning";
import TrainingAndLearningDetailsPage from "@/workflow-Details[id]/TrainingAndLearningDetailsPage";
import ExtendedTruthMatrix from "@/workflows/extendedTruthMatrix";

export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "workflows/observation-transcription",
        element: <ObservationTranscription />,
      },
      {
        path: "workflows/conversation-analysis",
        element: <ConversationAnalysisAndSummary />,
      },
      {
        path: "workflows/therapy-and-couching",
        element: <TherapyAndCouching />,
      },
      {
        path: "workflows/extended-truth-matrix",
        element: <ExtendedTruthMatrix />,
        },
      { path: "workflows/crm-integration", element: <CRMIntegration /> },
      { path: "workflows/sales-objections", element: <SalesObjection /> },
      { path: "workflows/training-and-learning", element: <TrainingAndLearning /> },
      { path: "/sessions/:sessionId", element: <ObservationDetailPage /> },
      {
        path: "/conversation/:conversationId",
        element: <ConversationAnalysisDetailsPage />,
      },
      { path: "/therapy/:therapyId", element: <TherapyDetailPage /> },
      { path: "/crm/:crmId", element: <CrmDetailsPage /> },
      {
        path: "/sales-objections/:saleId",
        element: <SaleObjectionDetailsPage />,
      },

      { path: "/training-and-learning/:trainingId", element: <TrainingAndLearningDetailsPage /> },
    ],
  },
];
