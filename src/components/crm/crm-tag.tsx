import { useCrmFollowUpTriggers } from "@/data/hooks/useCrm";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/card";

export function CRMtagcomp({ conversationId }: { conversationId?: string }) {
  const { data, isError, error } = useCrmFollowUpTriggers(conversationId);
  const { t } = useTranslation();
  if (isError) {
    return <div>{String((error as Error)?.message || error)}</div>;
  }
  const tags = Array.isArray(data?.[0]?.output?.emotions)
    ? (data![0].output.emotions as string[])
    : [];

  return (
    <Card className="p-4 bg-black/20 border flex-row flex-wrap gap-2 border-white/20 text-white max-w-xl items-center rounded-2xl">
      <h3 className="w-full text-lg font-semibold mb-2">
        {t(
          "admin.xtm.selection.sections.3.2.title",
          "3.2 - CRM Tag Assignment"
        )}
      </h3>

      {tags.length === 0 ? (
        <div className="w-full flex flex-col items-center justify-center gap-2 py-6 text-center">
          <div className="text-sm text-white/70 max-w-sm">
            {t("workflows.crm.sections.3.2.empty")}
          </div>
        </div>
      ) : (
        tags.map((item, index) => (
          <div
            key={index}
            className="px-3 bg-white/10 w-fit border border-white/10 rounded-xl"
          >
            <p className="capitalize">{item}</p>
          </div>
        ))
      )}
    </Card>
  );
}

export default CRMtagcomp;
