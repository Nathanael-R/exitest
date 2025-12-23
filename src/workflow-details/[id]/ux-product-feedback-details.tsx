import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import UserEmotion from "@/components/ux-product-feedback/components/user-emotion";
import UserPosture from "@/components/ux-product-feedback/components/user-posture";
import UserResponseMapping from "@/components/ux-product-feedback/components/user-response-mapping";
import UserVisualFeedback from "@/components/ux-product-feedback/components/user-visual-feedback";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";

function UXProductFeedbackDetails() {
  const { t } = useTranslation();
  const { conversationId } = useParams<{ conversationId: string }>();
  const [searchParams] = useSearchParams();
  const initialSectionsParam = searchParams.get("sections");

  // State to manage currently visible sections
  const [currentVisibleSections, setCurrentVisibleSections] = useState<
    string[]
  >(initialSectionsParam ? initialSectionsParam.split(",") : []);

  useEffect(() => {
    const newSectionsParam = searchParams.get("sections");
    const newSections = newSectionsParam ? newSectionsParam.split(",") : [];
    if (
      JSON.stringify(newSections) !== JSON.stringify(currentVisibleSections)
    ) {
      setCurrentVisibleSections(newSections);
    }
  }, [searchParams, currentVisibleSections]);

  const componentSections = [
    { id: "6.1", comp: conversationId ? <UserPosture /> : null },
    { id: "6.2", comp: conversationId ? <UserEmotion /> : null },
    { id: "6.3", comp: conversationId ? <UserVisualFeedback /> : null },
    {
      id: "6.4",
      comp: conversationId ? (
        <UserResponseMapping conversationId={conversationId} />
      ) : null,
    },
  ];

  return (
    <div className="p-5 md:py-12">
      <div className="space-y-6">
        <PageBreadcrumb
          conversationId={conversationId}
          pageName={t("workflows.uxProductFeedback.title")}
          pageHref="/workflows/ux-product-feedback"
          sessionLabel={t("admin.xtm.sessionLabel", "Session")}
        />
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-balance text-white">
            {t("workflows.uxProductFeedback.title")}
          </h1>
        </div>

        <div className="space-y-8">
          {componentSections.map(
            (section) =>
              currentVisibleSections.includes(section.id) &&
              conversationId && <div key={section.id}>{section.comp}</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UXProductFeedbackDetails;
