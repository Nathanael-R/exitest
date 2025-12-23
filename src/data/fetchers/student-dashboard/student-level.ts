import { withLang, withLangInit } from "@/lib/withLang";

export const fetchStudentLevel = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/total-session-completed`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch student level data");
  }
  return data;
};
