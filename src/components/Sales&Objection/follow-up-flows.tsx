import { ArrowDown, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export interface FollowUpData {
  _id: string;
  conversationId: string;
  output: {
    persona: string;
    emotions: string[];
    engagementLevel: string;
    action: {
      type: string;
      template: string;
      channel: string;
      note: string;
    };
  };
}

interface FollowUpFlowsProps {
  data: FollowUpData | null;
  loading: boolean;
  error: string | null;
}

export function FollowUpFlows({ data }: FollowUpFlowsProps) {
  const { t } = useTranslation()
  return (
<div className="rounded-lg md:p-6 p-0">
  <h2 className="text-lg font-semibold text-white mb-6">4.4 - {t('workflows.sales.sections.4.4.title')}</h2>

  {data ? (
    <>
      <div className="mb-6">
        <div className="flex flex-col md:flex-row items-stretch gap-4">
         
          <div className="w-full md:w-1/2 backdrop-blur-md bg-white/5 rounded-lg p-4">
            <div className="text-yellow-500 font-medium mb-2">{t('workflows.sales.sections.4.4.table.title')}</div>
            <div className="text-white space-y-2">
              <div>
                Persona: <span className="font-semibold">{data.output.persona}</span>
              </div>
              <div>
                Engagement:{" "}
                <span className="font-semibold capitalize">
                  {data.output.engagementLevel}
                </span>
              </div>
            </div>
          </div>

          {/* Arrow - Hidden on mobile, visible on md and up */}
          <div className="hidden md:flex items-center justify-center mx-2">
            <ArrowRight className="w-6 h-6 text-gray-400" />
          </div>

          {/* Arrow - Only shown on mobile */}
          <div className="flex md:hidden items-center justify-center py-2">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Recommended Action */}
          <div className="w-full md:w-1/2 backdrop-blur-md bg-white/5 rounded-lg p-4">
            <div className="text-blue-400 font-medium mb-2">{t('workflows.sales.sections.4.4.table.recommended')}</div>
            <div className="text-white space-y-1">
              <div>
                Type:{" "}
                <span className="font-semibold capitalize">
                  {data.output.action.type}
                </span>
              </div>
              <div>
                {t('workflows.sales.sections.4.4.table.template')}:{" "}
                <span className="font-semibold">{data.output.action.template}</span>
              </div>
              <div>
                {t('workflows.sales.sections.4.4.table.channel')}:{" "}
                <span className="font-semibold capitalize">
                  {data.output.action.channel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 backdrop-blur-md bg-white/5 rounded-lg p-4">
        <h3 className="text-white font-medium mb-2">{t('workflows.sales.sections.4.4.table.notes')}</h3>
        <div className="rounded-lg p-4 text-gray-300 text-sm">
          {data.output.action.note}
        </div>
      </div>

      <div>
        <h3 className="text-white font-medium mb-4">{t('workflows.sales.sections.4.4.table.emotional_state')}</h3>
        <div className="flex flex-wrap gap-2">
          {data.output.emotions.map((emotion, index) => (
            <span
              key={index}
              className="px-3 py-1 backdrop-blur-md bg-white/5 text-gray-200 rounded-full text-sm capitalize"
            >
              {emotion}
            </span>
          ))}
        </div>
      </div>
    </>
  ) : (
    <div className="text-gray-400">No follow-up data available</div>
  )}
</div>

  );
}
