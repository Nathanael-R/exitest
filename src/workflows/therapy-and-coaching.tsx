import { TherapyAndCoachingModal } from "@/components/therapy-and-coaching/components/therapy-and-coaching-modal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function TherapyAndCoaching() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.therapy.title")}
      mobileTitle={t("workflows.therapyAndCoaching.title")}
      breadcrumb={{
        pageName: t("workflows.therapyAndCoaching.title"),
        pageHref: "/workflows/therapy-and-coaching",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <TherapyAndCoachingModal
          isOpen={isOpen}
          onClose={onClose}
          conversationId={conversationId}
        />
      )}
    />
  );
}
