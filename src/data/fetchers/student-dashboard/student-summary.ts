import { withLang, withLangInit } from "@/lib/withLang";

export const fetchStudentSummary = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/student-data`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch student summary data");
  }
  return data;
};
