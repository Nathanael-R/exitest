import { CrmSelectionModal } from "@/components/crm/CrmSelectionModal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function CRMIntegration() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.crmIntegration.title")}
      breadcrumb={{
        pageName: t("workflows.crmIntegration.title"),
        pageHref: "/workflows/crm-integration",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <CrmSelectionModal
          isOpen={isOpen}
          onClose={onClose}
          conversationId={conversationId}
        />
      )}
    />
  );
}
