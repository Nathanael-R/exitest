import { SaleObjectionSelectionModal } from "@/components/Sales&Objection/SaleObjectionSelectionModal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function SaleObjection() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.sales.title")}
      mobileTitle={t("workflows.sales.title")}
      breadcrumb={{
        pageName: t("workflows.sales.title"),
        pageHref: "/workflows/sales-objections",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <SaleObjectionSelectionModal
          isOpen={isOpen}
          onClose={onClose}
          saleId={conversationId}
        />
      )}
    />
  );
}
