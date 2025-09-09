import RootLayout from "@/layout/RootLayout";
import CRMIntegration from "@/workflows/CRMIntegration";
import ConversationAnalysisAndSummary from "@/workflows/ConversationAnalysis&Summarization";
import ObservationTranscription from "@/workflows/ObservationTranscription";
import SalesObjection from "@/workflows/Sales&Objection";
import TherapyAndCouching from "@/workflows/therapy-and-coaching";
import TrainingAndLearning from "@/workflows/training-and-learning";
import ExtendedTruthMatrix from "@/workflows/extended-truth-matrix";
import type { RouteObject } from "react-router-dom";
import Home from "../Home";
import StrategicDecision from "@/workflows/strategic-decision";
import UXProductFeedback from "@/workflows/ux-product-feedback";
import ExtendedTruthMatrixDetails from "@/workflow-details/[id]/extended-truth-matrix-details";
import ObservationDetailPage from "@/workflow-details/[id]/observationDetailPage";
import UXProductFeedbackDetails from "@/workflow-details/[id]/ux-product-feedback-details";
import StrategicDecisionsDetails from "@/workflow-details/[id]/strategic-decisions-details";
import ConversationAnalysisDetailsPage from "@/workflow-details/[id]/conversationAnaylsisDetailsPage";
import CrmDetailsPage from "@/workflow-details/[id]/crmDetailsPage";
import TherapyDetailPage from "@/workflow-details/[id]/therapy-details";
import SaleObjectionDetailsPage from "@/workflow-details/[id]/SaleObjectionDetailsPage";
import TrainingAndLearningDetailsPage from "@/workflow-details/[id]/TrainingAndLearningDetailsPage";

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
        path: "workflows/therapy-and-coaching",
        element: <TherapyAndCouching />,
      },
      {
        path: "workflows/extended-truth-matrix",
        element: <ExtendedTruthMatrix />,
      },
      {
        path: "/extended-truth-matrix/:conversationId",
        element: <ExtendedTruthMatrixDetails />,
      },
      { path: "workflows/crm-integration", element: <CRMIntegration /> },
      { path: "workflows/sales-objections", element: <SalesObjection /> },
      {
        path: "workflows/training-and-learning",
        element: <TrainingAndLearning />,
      },
      { path: "/sessions/:sessionId", element: <ObservationDetailPage /> },
      { path: "workflows/strategic-decision", element: <StrategicDecision /> },
      { path: "workflows/ux-product-feedback", element: <UXProductFeedback /> },
      { path: "ux-product-feedback/:conversationId", element: <UXProductFeedbackDetails /> },
      {
        path: "strategic-decision/:therapyId",
        element: <StrategicDecisionsDetails />,
      },
      {
        path: "/conversation/:conversationId",
        element: <ConversationAnalysisDetailsPage />,
      },
      { path: "/therapy-and-coaching/:conversationId", element: <TherapyDetailPage /> },
      { path: "/crm/:crmId", element: <CrmDetailsPage /> },
      {
        path: "/sales-objections/:saleId",
        element: <SaleObjectionDetailsPage />,
      },

      {
        path: "/training-and-learning/:trainingId",
        element: <TrainingAndLearningDetailsPage />,
      },
    ],
  },
];
