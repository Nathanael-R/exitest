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
const ExtendedAvatarTest = lazy(() => import("@/(dashboard)/extended-avatar"));

export const appRoutes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "student-dashboard/workflows",
        element: (
          <ProtectedRoute>
            <SessionsDashboardLayout />
          </ProtectedRoute>
        ),
        children: [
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
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ObservationTranscription />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ObservationDetailPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "conversation-analysis",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ConversationAnalysisAndSummary />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ConversationAnalysisDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "crm-integration",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <CRMIntegration />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <CrmDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "sales-objections",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <SalesObjection />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <SaleObjectionDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "strategic-decision",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <StrategicDecision />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <StrategicDecisionsDetails />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "ux-product-feedback",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <UXProductFeedback />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <UXProductFeedbackDetails />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "therapy-and-coaching",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TherapyAndCoaching />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TherapyDetailPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "training-and-learning",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TrainingAndLearning />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TrainingAndLearningDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "extended-truth-matrix",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ExtendedTruthMatrix />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ExtendedTruthMatrixDetails />
                  </Suspense>
                ),
              },
            ],
          },
        ],
      },
      {
        path: "admin-dashboard/workflows",
        element: (
          <ProtectedRoute>
            <SessionsDashboardLayout />
          </ProtectedRoute>
        ),
        children: [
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
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ObservationTranscription />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ObservationDetailPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "conversation-analysis",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ConversationAnalysisAndSummary />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ConversationAnalysisDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "crm-integration",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <CRMIntegration />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <CrmDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "sales-objections",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <SalesObjection />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <SaleObjectionDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "strategic-decision",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <StrategicDecision />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <StrategicDecisionsDetails />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "ux-product-feedback",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <UXProductFeedback />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <UXProductFeedbackDetails />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "therapy-and-coaching",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TherapyAndCoaching />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TherapyDetailPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "training-and-learning",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TrainingAndLearning />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <TrainingAndLearningDetailsPage />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: "extended-truth-matrix",
            children: [
              {
                index: true,
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ExtendedTruthMatrix />
                  </Suspense>
                ),
              },
              {
                path: "session/:conversationId",
                element: (
                  <Suspense
                    fallback={
                      <div className="p-6 text-center text-white/70">
                        Loading…
                      </div>
                    }
                  >
                    <ExtendedTruthMatrixDetails />
                  </Suspense>
                ),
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
                <Suspense
                  fallback={
                    <div className="p-6 text-center text-white/70">
                      Loading dashboard…
                    </div>
                  }
                >
                  <AdminDashboard />
                </Suspense>
              </ProtectedRoute>
            ),
          },
          {
            path: "/admin-dashboard/all-students",
            element: (
              <ProtectedRoute>
                <Suspense
                  fallback={
                    <div className="p-6 text-center text-white/70">
                      Loading dashboard…
                    </div>
                  }
                >
                  <ViewStudentsDashboard />
                </Suspense>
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
          {
            index: true,
            element: (
              <ProtectedRoute>
                <Suspense
                  fallback={
                    <div className="p-6 text-center text-white/70">
                      Loading dashboard…
                    </div>
                  }
                >
                  <StudentDashboard />
                </Suspense>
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
          }
        ],
      },
      {
        path: "/extended-avatar",
        element: (
          <ProtectedRoute>
            <Suspense
              fallback={
                <div className="p-6 text-center text-white/70">
                  Loading dashboard…
                </div>
              }
            >
              <ExtendedAvatarTest />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: "/login",
        element: <Login />,
      },
      /**
       * @deprecated 
       */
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
        path: "/call/end",
        element: (
          <ProtectedRoute>
            <EndCallScreen />
          </ProtectedRoute>
        ),
      },
      
      {
        path: "/user-redirect",
        element: (
          <ProtectedRoute>
            <RedirectPage />
          </ProtectedRoute>
        ),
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
        path: "/deactivated",
        element: <Deactivated />,
      },
      {
        path: "/landing",
        element: <LandingPage />,
      },
    ],
  },
];
