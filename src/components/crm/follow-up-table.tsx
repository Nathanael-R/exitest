import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { AutomationItem } from "./automation-item";

interface FollowUpTableProps {
  conversationId: string;
}

export function FollowUpTable({ conversationId }: FollowUpTableProps) {
  const { t } = useTranslation();
  return (
    <Card className="flex-grow bg-black/20 border border-white/20 rounded-2xl">
      <CardHeader>
        <CardTitle className="text-white text-base">
          3.5 – {t("workflows.crm.sections.3.4.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <AutomationItem conversationId={conversationId} />
      </CardContent>
    </Card>
  );
}
