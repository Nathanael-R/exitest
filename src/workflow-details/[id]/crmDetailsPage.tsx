import CrmDetailsContent from "@/components/crm/CrmDetailsContent";
import { ManageCrmContentModal } from "@/components/crm/ManageCrmContentModal";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";

export default function CrmDetailsPage() {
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
        <PageBreadcrumb
          conversationId={conversationId}
          pageName={t("workflows.crmIntegration.title")}
          pageHref="/workflows/crm-integration"
          sessionLabel={t("admin.xtm.sessionLabel", "Session")}
        />

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">{t("workflows.crmIntegration.title")}</h1>
        </div>

        <CrmDetailsContent
          selectedSections={currentVisibleSections}
          conversationId={conversationId}
        />
      </div>
      <ManageCrmContentModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        currentSections={currentVisibleSections}
        onApplyChanges={setCurrentVisibleSections}
      />
    </div>
  );
}
