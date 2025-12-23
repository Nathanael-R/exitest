import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useCrmFollowUpTriggers } from "@/data/hooks/useCrm";
import { useTranslation } from "react-i18next";

export function AutomationItem({ conversationId }: { conversationId: string }) {
  const { data, error, isError } = useCrmFollowUpTriggers(conversationId);
  const { t } = useTranslation();
  if (isError) {
    return (
      <div className="text-red-400 p-4 bg-red-500/10 rounded-lg">
        {String(error)}
      </div>
    );
  }
  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center gap-3 flex-wrap md:flex-nowrap">
      <div className="w-full md:w-1/2 backdrop-blur-md bg-white/5 rounded-lg p-4">
        <div className="text-yellow-500 font-medium mb-2">{t("workflows.crm.sections.3.4.items.trigger")}</div>
        <div className="text-white space-y-2">
          <div>
            {t("workflows.crm.sections.3.4.items.objection")}:{" "}
            <span className="font-semibold capitalize">
              {data?.[0]?.output?.trigger?.objection}
            </span>
          </div>
          <div>
            {t("workflows.crm.sections.3.4.items.persona")}:{" "}
            <span className="font-semibold">
              {data?.[0]?.output?.trigger?.persona}
            </span>
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center mx-2">
        <ArrowRight className="w-6 h-6 text-gray-400" />
      </div>
      <div className="flex md:hidden items-center justify-center py-2">
        <ArrowDown className="w-6 h-6 text-gray-400" />
      </div>

      <div className="w-full md:w-1/2 backdrop-blur-md bg-white/5 rounded-lg p-4">
        <div className="text-blue-400 font-medium mb-2">
          {t("workflows.sales.sections.4.4.table.recommended")}
        </div>
        <div className="text-white">
          <span className="font-semibold capitalize">
            {data?.[0]?.output?.action?.type}
          </span>
          <span className="font-semibold">
            {data?.[0]?.output?.action?.template}
          </span>
        </div>
      </div>
    </div>
  );
}

export default AutomationItem;
