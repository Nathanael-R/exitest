import InfoTable from "@/components/ui/info-table";
import { useNeedsObjectionsIdeas } from "@/data/hooks/useConversationAnalysis";
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

interface NeedsObjectionsIdeasSectionProps {
  conversationId?: string;
  persona?: ConversationPersona;
}

export function NeedsObjectionsIdeasSection({
  conversationId,
  persona,
}: NeedsObjectionsIdeasSectionProps) {
  const { t } = useTranslation();
  const needsQuery = useNeedsObjectionsIdeas(conversationId, persona);

  const needsRows = useMemo(() => {
    const data = needsQuery.data;
    if (!data) return [];

    const max = Math.max(
      data.needs?.length || 0,
      data.objections?.length || 0,
      data.ideas?.length || 0
    );

    return Array.from({ length: max }).map((_, index) => ({
      needs: data.needs?.[index] || "",
      objections: data.objections?.[index] || "",
      ideas: data.ideas?.[index] || "",
    }));
  }, [needsQuery.data]);

  return (
    <div className="w-full border border-white/20 p-4 md:p-6 rounded-2xl backdrop-blur-md bg-white/10">
      <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 md:mb-4">
        2.3 {" "}
        {t(
          "admin.xtm.selection.sections.2.3.title",
          "2.3 Extraction of needs, objections, ideas"
        )}
      </h2>
      <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-5 md:mb-6">
        {t(
          "admin.xtm.selection.sections.2.3.description",
          "Categorizes and prioritizes key points from the conversation."
        )}
      </p>

      {!conversationId && (
        <div className="text-gray-400">
          {t(
            "conversation.detail.needs.noConversation",
            "Select a conversation to explore needs, objections, and ideas."
          )}
        </div>
      )}

      {conversationId && needsQuery.isLoading && (
        <div className="text-gray-400">
          {t("conversation.detail.needs.loading", "Loading data...")}
        </div>
      )}

      {conversationId && needsQuery.isError && (
        <div className="text-red-400">
          {t("conversation.detail.needs.error", "Error loading data")}: {(
            needsQuery.error as Error
          )?.message}
        </div>
      )}

      {conversationId && needsQuery.isSuccess && needsQuery.data && (
        <div className="border border-white/20 rounded-2xl overflow-hidden">
          <InfoTable
            className="bg-transparent"
            rowKey={(row, index) => index}
            columns={[
              {
                header: t(
                  "conversation.detail.needs.table.needs",
                  "Strength"
                ),
                accessor: "needs",
              },
              {
                header: t(
                  "conversation.detail.needs.table.objections",
                  "Gap"
                ),
                accessor: "objections",
              },
              {
                header: t(
                  "conversation.detail.needs.table.ideas",
                  "Recommendation"
                ),
                accessor: "ideas",
              },
            ]}
            data={needsRows}
          />
        </div>
      )}
    </div>
  );
}
