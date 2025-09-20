import Login from "@/(auth)/login";
import Signup from "@/(auth)/signup";
import VerifyEmail from "@/(auth)/verify-email";
import AdminDashboard from "@/(dashboard)/admin-dashboard";
import StudentDashboard from "@/(dashboard)/student-dashboard";
import ViewStudentsDashboard from "@/(dashboard)/view-students-dashboard";
import OverviewDashboardPage from "@/Home";
import RootLayout from "@/layout/RootLayout";
import SessionsDashboardLayout from "@/layout/sessions-dashboard-layout";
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
import ProtectedRoute from "./ProtectedRoute";
import TopTopicsPage from "@/components/admin-dashboard/table-details/top-topics-page";
import EmotionalStatesPage from "@/components/admin-dashboard/table-details/emotional-states-page";
import StudentsProgressPage from "@/components/admin-dashboard/table-details/students-progress-page";
import ExtendedAvatarTest from "@/(dashboard)/extended-avatar";
import LandingPage from "@/(website)/landing";
import CallScreen from "@/components/extended-avatar";

export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin-dashboard/workflows",
        element: (
          <ProtectedRoute>
            <SessionsDashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <OverviewDashboardPage /> },
          { path: "overview", element: <OverviewDashboardPage /> },
          {
            path: "observation-transcription",
            children: [
              { index: true, element: <ObservationTranscription /> },
              {
                path: "session/:conversationId",
                element: <ObservationDetailPage />,
              },
            ],
          },
          {
            path: "conversation-analysis",
            children: [
              { index: true, element: <ConversationAnalysisAndSummary /> },
              {
                path: "session/:conversationId",
                element: <ConversationAnalysisDetailsPage />,
              },
            ],
          },
          {
            path: "crm-integration",
            children: [
              { index: true, element: <CRMIntegration /> },
              { path: "session/:conversationId", element: <CrmDetailsPage /> },
            ],
          },
          {
            path: "sales-objections",
            children: [
              { index: true, element: <SalesObjection /> },
              {
                path: "session/:conversationId",
                element: <SaleObjectionDetailsPage />,
              },
            ],
          },
          {
            path: "strategic-decision",
            children: [
              { index: true, element: <StrategicDecision /> },
              {
                path: "session/:conversationId",
                element: <StrategicDecisionsDetails />,
              },
            ],
          },
          {
            path: "ux-product-feedback",
            children: [
              { index: true, element: <UXProductFeedback /> },
              {
                path: "session/:conversationId",
                element: <UXProductFeedbackDetails />,
              },
            ],
          },
          {
            path: "therapy-and-coaching",
            children: [
              { index: true, element: <TherapyAndCoaching /> },
              {
                path: "session/:conversationId",
                element: <TherapyDetailPage />,
              },
            ],
          },
          {
            path: "training-and-learning",
            children: [
              { index: true, element: <TrainingAndLearning /> },
              {
                path: "session/:conversationId",
                element: <TrainingAndLearningDetailsPage />,
              },
            ],
          },
          {
            path: "extended-truth-matrix",
            children: [
              { index: true, element: <ExtendedTruthMatrix /> },
              {
                path: "session/:conversationId",
                element: <ExtendedTruthMatrixDetails />,
              },
            ],
          },
        ],
      },
      {
        path: "/admin-dashboard",
        children: [
          {
            index: true,
            element: (
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            ),
          },
          {
            path: "/admin-dashboard/all-students",
            element: (
              <ProtectedRoute>
                <ViewStudentsDashboard />
              </ProtectedRoute>
            ),
          },
          {
            path: "/admin-dashboard/topics",
            element: (
              <ProtectedRoute>
                <TopTopicsPage />
              </ProtectedRoute>
            ),
          },
          {
            path: "/admin-dashboard/emotional-states",
            element: (
              <ProtectedRoute>
                <EmotionalStatesPage />
              </ProtectedRoute>
            ),
          },
          {
            path: "/admin-dashboard/students-progress",
            element: (
              <ProtectedRoute>
                <StudentsProgressPage />
              </ProtectedRoute>
            ),
          },
        ],
      },
      {
        path: "/student-dashboard",
        children: [
          { index: true, element: <StudentDashboard /> },
        ],
      },
      {
        path: "/extended-avatar",
        element: (
          <ProtectedRoute>
            <ExtendedAvatarTest />
          </ProtectedRoute>
        ),
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/call",
        element: <CallScreen />
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/verify-email",
        element: <VerifyEmail />,
      },
      {
        path: "/landing",
        element: <LandingPage />,
      }
    ],
  },
];
