import { SectionSelectionModal } from "@/components/observation/SectionSelectionModal";
import WorkflowSessionsPage from "@/workflows/components/WorkflowSessionsPage";
import { useTranslation } from "react-i18next";

export default function ObservationTranscription() {
  const { t } = useTranslation();

  return (
    <WorkflowSessionsPage
      title={t("workflows.observation.title", "Observation")}
      mobileTitle={t(
        "workflows.observationTranscription.title",
        "Observation & Transcription"
      )}
      breadcrumb={{
        pageName: t(
          "workflows.observationTranscription.title",
          "Observation & Transcription"
        ),
        pageHref: "/workflows/observation-transcription",
      }}
      renderModal={({ conversationId, isOpen, onClose }) => (
        <SectionSelectionModal
          isOpen={isOpen}
          onClose={onClose}
          conversationId={conversationId}
        />
      )}
    />
  );
}
