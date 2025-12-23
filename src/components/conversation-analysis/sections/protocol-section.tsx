import { ProtocolTable } from "../protocol-table";
import { useProtocolData } from "@/data/hooks/useConversationAnalysis";
import { useTranslation } from "react-i18next";

interface ProtocolSectionProps {
  conversationId?: string;
}

export function ProtocolSection({ conversationId }: ProtocolSectionProps) {
  const { t } = useTranslation();
  const protocolQuery = useProtocolData(conversationId);

  return (
    <div className="space-y-4 backdrop-blur-md bg-white/10">
      {!conversationId && (
        <div className="text-gray-400">
          {t(
            "conversation.detail.protocol.noConversation",
            "Select a conversation to review protocol data."
          )}
        </div>
      )}

      {conversationId && protocolQuery.isLoading && (
        <div className="text-gray-400">
          {t(
            "conversation.detail.protocol.loading",
            "Loading protocol data..."
          )}
        </div>
      )}

      {conversationId && protocolQuery.isError && (
        <div className="text-red-400">
          {t(
            "conversation.detail.protocol.error",
            "Error loading protocol data"
          )}
          : {(protocolQuery.error as Error)?.message}
        </div>
      )}

      {conversationId && protocolQuery.isSuccess && protocolQuery.data?.output && (
        <ProtocolTable data={protocolQuery.data.output} />
      )}
    </div>
  );
}
