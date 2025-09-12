import { Badge } from "@/components/ui/badge";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useCrmFollowUpTriggers } from "@/data/hooks/useCrm";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { AutomationItem } from "./automation-item";
import { da } from "date-fns/locale";

interface FollowUpTableProps {
  conversationId: string;
}

export function FollowUpTable({ conversationId }: FollowUpTableProps) {
  const { data, error, isError, isLoading } = useCrmFollowUpTriggers(conversationId);

  if (isError) {
    return <div className="text-red-400 p-4 bg-red-500/10 rounded-lg">{String(error)}</div>;
  }


  return (
    <Card className="flex-grow bg-black/20 border border-white/20 rounded-2xl">
      <CardHeader>
        <CardTitle className="text-white text-base">
          3.5 – Follow-Up Automation Triggers
        </CardTitle>
      </CardHeader>
      <CardContent>
        <AutomationItem
          trigger={[
            { label: "Objection", value: "Price" },
            { label: "Persona", value: data ? data[0].output.persona : "Unknown" },
          ]}
          action={[{ label: data ? data[0].output.action.type : "Unknown", value: data ? data[0].output.action.template : "Unknown" }]}
        />
      </CardContent>
    </Card>
  );
}

