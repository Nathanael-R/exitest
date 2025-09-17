import Metric from "./components/student-metrics";

export default function StudentMetrics() {
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
      <Metric
        label="Total Students"
        value="120"
        trend="+5%"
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
