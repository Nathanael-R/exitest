import React from "react";
import { ArrowRight } from "lucide-react";

export type SimpleAutomationRuleProps = {
  trigger: { label: string; value: string }[];
  action: { label: string; value: string }[];
};

export function AutomationItem({ trigger, action }: SimpleAutomationRuleProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
      <div className="bg-white/5 border border-white/10 rounded-lg p-4">
        <div className="text-xs uppercase text-gray-400 mb-1">Trigger</div>
        {trigger.map((t) => (
          <div key={t.label} className="text-gray-200">
            {t.label}: <span className="font-semibold">{t.value}</span>
          </div>
        ))}
      </div>
      <div className="hidden lg:flex items-center justify-center">
        <ArrowRight className="w-6 h-6 text-gray-500" />
      </div>
      <div className="bg-white/5 border border-white/10 rounded-lg p-4">
        <div className="text-xs uppercase text-gray-400 mb-1">Action</div>
        {action.map((a) => (
          <div key={a.label} className="text-gray-200">
            {a.label}: <span className="font-semibold">{a.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AutomationItem;