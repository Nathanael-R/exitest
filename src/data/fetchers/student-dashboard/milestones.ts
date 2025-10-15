import { withLang } from "@/lib/withLang";

export const fetchStudentMilestones = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/milestone-bages`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  console.log("Milestone Data:", data);
  if (!response.ok) {
    throw new Error("Failed to fetch milestone data");
  }
  return data;
};
