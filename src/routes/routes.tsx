import Login from "@/(auth)/login";
import Signup from "@/(auth)/signup";
import VerifyEmail from "@/(auth)/verify-email";
import NewCallPage from "@/(dashboard)/call-page";
import LandingPage from "@/(website)/landing";
import EmotionalStatesPage from "@/components/admin-dashboard/table-details/emotional-states-page";
import StudentsProgressPage from "@/components/admin-dashboard/table-details/students-progress-page";
import TopTopicsPage from "@/components/admin-dashboard/table-details/top-topics-page";
import Deactivated from "@/components/deactivated";
import CallScreen from "@/components/extended-avatar";
import RedirectPage from "@/components/redirect-page";
import EndCallScreen from "@/components/student-dashboard/end-call-screen";
import WeeklyEngagementDetails from "@/components/student-dashboard/weekly-engagement/weekly-engagement-details";
import OverviewDashboardPage from "@/Home";
import RootLayout from "@/layout/RootLayout";
import SessionsDashboardLayout from "@/layout/sessions-dashboard-layout";
import { Suspense, lazy } from "react";
import type { RouteObject } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import TestCallPage from "@/(dashboard)/test-call-page";
const AdminDashboard = lazy(() => import("@/(dashboard)/admin-dashboard"));
const StudentDashboard = lazy(() => import("@/(dashboard)/student-dashboard"));
const ViewStudentsDashboard = lazy(
  () => import("@/(dashboard)/view-students-dashboard")
);
const SaleObjectionDetailsPage = lazy(
  () => import("@/workflow-details/[id]/SaleObjectionDetailsPage")
);
const TrainingAndLearningDetailsPage = lazy(
  () => import("@/workflow-details/[id]/TrainingAndLearningDetailsPage")
);
const ConversationAnalysisDetailsPage = lazy(
  () => import("@/workflow-details/[id]/conversationAnaylsisDetailsPage")
);
const CrmDetailsPage = lazy(
  () => import("@/workflow-details/[id]/crmDetailsPage")
);
const ExtendedTruthMatrixDetails = lazy(
  () => import("@/workflow-details/[id]/extended-truth-matrix-details")
);
const ObservationDetailPage = lazy(
  () => import("@/workflow-details/[id]/observationDetailPage")
);
const StrategicDecisionsDetails = lazy(
  () => import("@/workflow-details/[id]/strategic-decisions-details")
);
const TherapyDetailPage = lazy(
  () => import("@/workflow-details/[id]/therapy-details")
);
const UXProductFeedbackDetails = lazy(
  () => import("@/workflow-details/[id]/ux-product-feedback-details")
);
const CRMIntegration = lazy(() => import("@/workflows/CRMIntegration"));
const ConversationAnalysisAndSummary = lazy(
  () => import("@/workflows/ConversationAnalysis&Summarization")
);
const ObservationTranscription = lazy(
  () => import("@/workflows/ObservationTranscription")
);
const SalesObjection = lazy(() => import("@/workflows/Sales&Objection"));
const ExtendedTruthMatrix = lazy(
  () => import("@/workflows/extended-truth-matrix")
);
const StrategicDecision = lazy(() => import("@/workflows/strategic-decision"));
const TherapyAndCoaching = lazy(
  () => import("@/workflows/therapy-and-coaching")
);
const TrainingAndLearning = lazy(
  () => import("@/workflows/training-and-learning")
);
const UXProductFeedback = lazy(() => import("@/workflows/ux-product-feedback"));
const FeatureRequestsPage = lazy(
  () => import("@/(dashboard)/feature-requests")
);

// Helper for Suspense
const withSuspense = (
  Component: React.ComponentType,
  fallbackText = "Loading…"
) => (
  <Suspense
    fallback={
      <div className="p-6 text-center text-white/70">{fallbackText}</div>
    }
  >
    <Component />
  </Suspense>
);

// Common Workflow Routes
const workflowRoutes: RouteObject[] = [
  {
    index: true,
    element: (
      <ProtectedRoute>
        <OverviewDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "overview",
    element: (
      <ProtectedRoute>
        <OverviewDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "observation-transcription",
    children: [
      { index: true, element: withSuspense(ObservationTranscription) },
      {
        path: "session/:conversationId",
        element: withSuspense(ObservationDetailPage),
      },
    ],
  },
  {
    path: "conversation-analysis",
    children: [
      { index: true, element: withSuspense(ConversationAnalysisAndSummary) },
      {
        path: "session/:conversationId",
        element: withSuspense(ConversationAnalysisDetailsPage),
      },
    ],
  },
  {
    path: "crm-integration",
    children: [
      { index: true, element: withSuspense(CRMIntegration) },
      {
        path: "session/:conversationId",
        element: withSuspense(CrmDetailsPage),
      },
    ],
  },
  {
    path: "sales-objections",
    children: [
      { index: true, element: withSuspense(SalesObjection) },
      {
        path: "session/:conversationId",
        element: withSuspense(SaleObjectionDetailsPage),
      },
    ],
  },
  {
    path: "strategic-decision",
    children: [
      { index: true, element: withSuspense(StrategicDecision) },
      {
        path: "session/:conversationId",
        element: withSuspense(StrategicDecisionsDetails),
      },
    ],
  },
  {
    path: "ux-product-feedback",
    children: [
      { index: true, element: withSuspense(UXProductFeedback) },
      {
        path: "session/:conversationId",
        element: withSuspense(UXProductFeedbackDetails),
      },
    ],
  },
  {
    path: "therapy-and-coaching",
    children: [
      { index: true, element: withSuspense(TherapyAndCoaching) },
      {
        path: "session/:conversationId",
        element: withSuspense(TherapyDetailPage),
      },
    ],
  },
  {
    path: "training-and-learning",
    children: [
      { index: true, element: withSuspense(TrainingAndLearning) },
      {
        path: "session/:conversationId",
        element: withSuspense(TrainingAndLearningDetailsPage),
      },
    ],
  },
  {
    path: "extended-truth-matrix",
    children: [
      { index: true, element: withSuspense(ExtendedTruthMatrix) },
      {
        path: "session/:conversationId",
        element: withSuspense(ExtendedTruthMatrixDetails),
      },
    ],
  },
];

export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <LandingPage /> },

      // Student Workflows
      {
        path: "student-dashboard/workflows",
        element: (
          <ProtectedRoute>
            <SessionsDashboardLayout />
          </ProtectedRoute>
        ),
        children: workflowRoutes,
      },

      // Admin Workflows
      {
        path: "admin-dashboard/workflows",
        element: (
          <ProtectedRoute>
            <SessionsDashboardLayout />
          </ProtectedRoute>
        ),
        children: workflowRoutes,
      },

      // Admin Dashboard
      {
        path: "/admin-dashboard",
        children: [
          {
            index: true,
            element: (
              <ProtectedRoute>
                {withSuspense(AdminDashboard, "Loading dashboard…")}
              </ProtectedRoute>
            ),
          },
          {
            path: "/admin-dashboard/all-students",
            element: (
              <ProtectedRoute>
                {withSuspense(ViewStudentsDashboard, "Loading dashboard…")}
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

      // Student Dashboard
      {
        path: "/student-dashboard",
        children: [
          {
            index: true,
            element: (
              <ProtectedRoute>
                {withSuspense(StudentDashboard, "Loading dashboard…")}
              </ProtectedRoute>
            ),
          },
          {
            path: "/student-dashboard/weekly-engagement-details",
            element: (
              <ProtectedRoute>
                <WeeklyEngagementDetails />
              </ProtectedRoute>
            ),
          },
        ],
      },

      // Auth & Public
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/verify-email", element: <VerifyEmail /> },
      { path: "/deactivated", element: <Deactivated /> },
      { path: "/landing", element: <LandingPage /> },
      {
        path: "/user-redirect",
        element: (
          <ProtectedRoute>
            <RedirectPage />
          </ProtectedRoute>
        ),
      },

      // Feature Requests Page
      {
        path: "/feature-requests",
        element: (
          <ProtectedRoute>
            {withSuspense(FeatureRequestsPage, "Loading feature requests…")}
          </ProtectedRoute>
        ),
      },

      // Call Routes (Deprecated?)
      {
        path: "/call",
        element: (
          <ProtectedRoute>
            <CallScreen />
          </ProtectedRoute>
        ),
      },
      {
        path: "/call/new",
        element: (
          <ProtectedRoute>
            <NewCallPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/call/test",
        element: (
          <ProtectedRoute>
            <TestCallPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/call/end",
        element: (
          <ProtectedRoute>
            <EndCallScreen />
          </ProtectedRoute>
        ),
      },
    ],
  },
];
