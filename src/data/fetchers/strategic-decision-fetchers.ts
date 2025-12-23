import { withLangInit } from "@/lib/withLang";

export const fetchStrategicDecisions = async (conversationId: string) => {
  const response = await fetch(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/4d6a6e79-7521-4f38-bd81-5b7330fd72d3",
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch strategic decisions");
  }
  return data;
};
