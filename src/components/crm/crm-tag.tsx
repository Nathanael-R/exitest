import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "../ui/card";
import { useCrmFollowUpTriggers } from "@/data/hooks/useCrm";

export function CRMtagcomp({ conversationId }: { conversationId?: string }) {
  const { data } = useCrmFollowUpTriggers(conversationId);
  return (
    <Card className="p-4 bg-black/20 border flex-row flex-wrap gap-2 border-white/20 text-white max-w-xl items-center rounded-2xl">
        <h3 className="w-full text-lg font-semibold mb-2">3.2 - CRM Tag Assignment</h3>
      {data && data[0]?.output?.emotions?.map((item, index) => (
        <div key={index} className="px-3 bg-white/10 w-fit border border-white/10 rounded-xl">
          <p className="capitalize">{item}</p>
        </div>
      ))}
    </Card>
  );
}

export default CRMtagcomp;
