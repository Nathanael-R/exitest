import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useAuthStore } from "@/lib/authStore";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function ExtendedTruthMatrix() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const role = useAuthStore((state) => state.role);
  const dashboardBase =
    role === "admin" ? "/admin-dashboard" : "/student-dashboard";
  const workflowBase = `${dashboardBase}/workflows/extended-truth-matrix`;

  return (
    <WorkflowSessionsPage
      title="Extended Truth Matrix"
      breadcrumb={{
        pageName: "Extended Truth Matrix",
        pageHref: "/workflows/extended-truth-matrix",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      onSessionOpen={(conversationId) =>
        navigate(`${workflowBase}/session/${conversationId}`)
      }
    />
  );
}
