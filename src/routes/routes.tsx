import AdminDashboard from "@/(dashboard)/admin-dashboard";
import ViewStudentsDashboard from "@/(dashboard)/view-students-dashboard";
import RootLayout from "@/layout/RootLayout";
import SaleObjectionDetailsPage from "@/workflow-details/[id]/SaleObjectionDetailsPage";
import TrainingAndLearningDetailsPage from "@/workflow-details/[id]/TrainingAndLearningDetailsPage";
import ConversationAnalysisDetailsPage from "@/workflow-details/[id]/conversationAnaylsisDetailsPage";
import CrmDetailsPage from "@/workflow-details/[id]/crmDetailsPage";
import ExtendedTruthMatrixDetails from "@/workflow-details/[id]/extended-truth-matrix-details";
import ObservationDetailPage from "@/workflow-details/[id]/observationDetailPage";
import StrategicDecisionsDetails from "@/workflow-details/[id]/strategic-decisions-details";
import TherapyDetailPage from "@/workflow-details/[id]/therapy-details";
import UXProductFeedbackDetails from "@/workflow-details/[id]/ux-product-feedback-details";
import CRMIntegration from "@/workflows/CRMIntegration";
import ConversationAnalysisAndSummary from "@/workflows/ConversationAnalysis&Summarization";
import ObservationTranscription from "@/workflows/ObservationTranscription";
import SalesObjection from "@/workflows/Sales&Objection";
import ExtendedTruthMatrix from "@/workflows/extended-truth-matrix";
import StrategicDecision from "@/workflows/strategic-decision";
import TherapyAndCoaching from "@/workflows/therapy-and-coaching";
import TrainingAndLearning from "@/workflows/training-and-learning";
import UXProductFeedback from "@/workflows/ux-product-feedback";
import type { RouteObject } from "react-router-dom";
import Home from "../Home";
import StudentDashboard from "@/(dashboard)/student-dashboard";

export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "workflows/observation-transcription",
        children: [
          { index: true, element: <ObservationTranscription /> },
          {
            path: "/workflows/observation-transcription/session/:conversationId",
            element: <ObservationDetailPage />,
          },
        ],
      },
      {
        path: "workflows/conversation-analysis",
        children: [
          { index: true, element: <ConversationAnalysisAndSummary /> },
          {
            path: "/workflows/conversation-analysis/session/:conversationId",
            element: <ConversationAnalysisDetailsPage />,
          },
        ],
      },
      {
        path: "workflows/crm-integration",
        children: [
          { index: true, element: <CRMIntegration /> },
          {
            path: "/workflows/crm-integration/session/:conversationId",
            element: <CrmDetailsPage />,
          },
        ],
      },
      {
        path: "workflows/sales-objections",
        children: [
          { index: true, element: <SalesObjection /> },
          {
            path: "/workflows/sales-objections/session/:conversationId",
            element: <SaleObjectionDetailsPage />,
          },
        ],
      },
      {
        path: "workflows/strategic-decision",
        children: [
          { index: true, element: <StrategicDecision /> },
          {
            path: "/workflows/strategic-decision/session/:conversationId",
            element: <StrategicDecisionsDetails />,
          },
        ],
      },
      {
        path: "workflows/ux-product-feedback",
        children: [
          { index: true, element: <UXProductFeedback /> },
          {
            path: "/workflows/ux-product-feedback/session/:conversationId",
            element: <UXProductFeedbackDetails />,
          },
        ],
      },
      {
        path: "workflows/therapy-and-coaching",
        children: [
          { index: true, element: <TherapyAndCoaching /> },
          {
            path: "/workflows/therapy-and-coaching/session/:conversationId",
            element: <TherapyDetailPage />,
          },
        ],
      },
      {
        path: "workflows/training-and-learning",
        children: [
          { index: true, element: <TrainingAndLearning /> },
          {
            path: "/workflows/training-and-learning/session/:conversationId",
            element: <TrainingAndLearningDetailsPage />,
          },
        ],
      },
      {
        path: "workflows/extended-truth-matrix",
        children: [
          { index: true, element: <ExtendedTruthMatrix /> },
          {
            path: "/workflows/extended-truth-matrix/session/:conversationId",
            element: <ExtendedTruthMatrixDetails />,
          },
        ],
      },
      {
        path: "/admin-dashboard",
        children: [
          { index: true, element: <AdminDashboard /> },
          {
            path: "/admin-dashboard/all-students",
            element: <ViewStudentsDashboard />,
          },
        ],
      },
      {
        path: "/student-dashboard",
        children: [
          { index: true, element: <StudentDashboard /> },
          // {
          //   path: "/admin-dashboard/all-students",
          //   element: <ViewStudentsDashboard />,
          // },
        ],
      },
      {
        path: "/login",
        
      }
    ],
  },
];
