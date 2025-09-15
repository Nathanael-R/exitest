import React from "react";
import Metric from "./components/student-metrics";
import { Award, Group } from "lucide-react";

export default function StudentMetrics() {
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
      <Metric
        label="Total Students"
        value="120"
        trend="+5%"
        icon={<Group className="text-white/50" size={20} />}
      />
      <Metric
        label="Average Progress Score"
        value="78%"
        trend="+5%"
        icon={<Award className="text-white/50" size={20} />}
      />
      <div className="" />
      <Metric
        label="Average Progress Score"
        value="78%"
        trend="+5%"
        icon={<Award className="text-white/50" size={20} />}
      />
    </div>
  );
}
