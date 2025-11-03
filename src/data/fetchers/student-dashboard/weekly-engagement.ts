import { withLang } from "@/lib/withLang";

export const fetchStudentWeekEngagement = async (user_id: string) => {
  const response = await fetch(
  withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/oculus-student-weekly-engagement`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  console.log("Weekly Engagement Data:", data);
  if (!response.ok) {
    throw new Error("Failed to fetch weekly engagement data");
  }
  return data;
};

export const fetchStudentWeekEngagementDetails = async (user_id: string) => {
  const response = await fetch(
  withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/weekly-engagement`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch weekly engagement details");
  }
  return data;
};
