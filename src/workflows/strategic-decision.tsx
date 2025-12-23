import { StrategicDecisionSelectionModal } from "@/components/strategic-decision/strategic-decisions-selection-modal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function StrategicDecision() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.strategicDecision.title")}
      breadcrumb={{
        pageName: t("workflows.strategicDecision.title"),
        pageHref: "/workflows/strategic-decision-support",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <StrategicDecisionSelectionModal
          isOpen={isOpen}
          onClose={onClose}
          conversationId={conversationId}
        />
      )}
    />
  );
}
