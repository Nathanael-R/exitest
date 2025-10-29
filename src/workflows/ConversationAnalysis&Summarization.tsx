import { ConversationSelectionModal } from "@/components/conversation-analysis/conversationSelectionModal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function ConversationAnalysisAndSummary() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.conversationAnalysis.title")}
      breadcrumb={{
        pageName: t("workflows.conversationAnalysis.title"),
        pageHref: "/workflows/conversation-analysis",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <ConversationSelectionModal
          isOpen={isOpen}
          onClose={onClose}
          conversationId={conversationId}
        />
      )}
    />
  );
}
