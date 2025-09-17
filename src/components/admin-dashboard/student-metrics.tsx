import { useTotalStudents } from "@/data/hooks/useAdmin";
import Metric from "./components/student-metrics";

export default function StudentMetrics() {
    const { data, isLoading } = useTotalStudents()

    if (isLoading) {
        return <div>Loading...</div>;
    }
    
    const arr = Array.isArray(data) ? data : [];
    const len = arr.length;
    const latestCount = len > 0 ? (arr[len - 1]?.userCount ?? 0) : 0;
    const prevCount = len > 1 ? (arr[len - 2]?.userCount ?? 0) : 0;

    const rawPercentChange = prevCount > 0
        ? ((Number(latestCount) - Number(prevCount)) / Number(prevCount)) * 100
        : 0;

    const trend = Number.isFinite(rawPercentChange)
        ? `${rawPercentChange >= 0 ? "+" : ""}${rawPercentChange.toFixed(0)}%`
        : "0%";
    
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
      <Metric
        label="Total Students"
        value={String(latestCount)}
        trend={trend}
        chartData={arr}
        dataKey="userCount"
      />
      <Metric
        label="Total Number of Sessions"
        value="3,177"
        trend="+5%"
      />
      <div className="" />
      <Metric
        label="Active Students"
        value="114"
        trend="-5%"
      />
    </div>
  );
}
