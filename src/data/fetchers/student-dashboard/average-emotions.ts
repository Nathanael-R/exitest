import { withLang } from "@/lib/withLang";

export const fetchStudentsAverageEmotions = async (user_id: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/68493e7c-d668-4edf-8472-d8f13f72a3f1`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id }),
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch students average emotions data");
  }
  return data;
};
