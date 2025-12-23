import { UXProductFeedbackModal } from "@/components/ux-product-feedback/ux-product-feedback-modal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function UXProductFeedback() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.uxProductFeedback.title")}
      breadcrumb={{
        pageName: t("workflows.uxProductFeedback.title"),
        pageHref: "/workflows/ux-product-feedback",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <UXProductFeedbackModal
          isOpen={isOpen}
          onClose={onClose}
          conversationId={conversationId}
        />
      )}
    />
  );
}
