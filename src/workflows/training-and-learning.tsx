import { TrainingSectionModal } from "@/components/ui/TrainingAndLearning/TrainingSectionModal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function TrainingAndLearning() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.training.title")}
      mobileTitle={t("workflows.trainingAndLearning.title")}
      breadcrumb={{
        pageName: t("workflows.trainingAndLearning.title"),
        pageHref: "/workflows/training-and-learning",
        sessionLabel: t("admin.xtm.sessionLabel"),
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <TrainingSectionModal
          isOpen={isOpen}
          onClose={onClose}
          trainingId={conversationId}
        />
      )}
    />
  );
}
