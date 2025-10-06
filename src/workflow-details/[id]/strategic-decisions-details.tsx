import StrategicDecisionDashboard from "@/components/strategic-decision/strategic-decision-page";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import { ManageTherapySectionModal } from "@/components/ui/therapy-and-couching/manageTherapySectionModal";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";

export default function StrategicDecisionsDetails() {
  const { t } = useTranslation();
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");

  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);

  useEffect(() => {
    const newSectionsParam = searchParams.get("sections");
    const newSections = newSectionsParam ? newSectionsParam.split(",") : [];
    if (
      JSON.stringify(newSections) !== JSON.stringify(currentVisibleSections)
    ) {
      setCurrentVisibleSections(newSections);
    }
  }, [searchParams, currentVisibleSections]);

  return (
    <div
      className="relative w-full min-h-screen"
    >
      <div className="p-6 md:p-10 space-y-6">
        <div className="flex items-center justify-between mb-8">
          <PageBreadcrumb
            conversationId={conversationId}
            pageName={t("workflows.strategicDecision.title")}
            pageHref="/workflows/strategic-decision-support"
            sessionLabel={t("admin.xtm.sessionLabel", "Session")}
          />
          <h1 className="text-3xl font-bold">{t("workflows.strategicDecision.title")}</h1>
        </div>
        <StrategicDecisionDashboard conversationId={conversationId} selectedSections={currentVisibleSections} />

      </div>
      <ManageTherapySectionModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  );
}
