import { withLang } from "@/lib/withLang";

export const fetchStudentWeekEngagement = async (user_id: string) => {
  const response = await fetch(
  withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/11bf53e3-b418-4802-919f-1818f929aebf`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  console.log("Weekly Engagement Data:", data);
  if (!response.ok) {
    throw new Error("Failed to fetch emotional trend data");
  }
  return data;
};

export const fetchStudentWeekEngagementDetails = async (user_id: string) => {
  const response = await fetch(
  withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/11bf53e3-b418-4802-919f-1818f929aebf`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  console.log("Weekly Engagement Data:", data);
  if (!response.ok) {
    throw new Error("Failed to fetch emotional trend data");
  }
  return data;
};
