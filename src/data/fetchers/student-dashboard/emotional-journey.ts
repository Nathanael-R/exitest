import { withLang, withLangInit } from "@/lib/withLang";

export const fetchStudentEmotionalJourney = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/new_engine_emotional_journey`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch emotional journey data");
  }
  return data;
};
