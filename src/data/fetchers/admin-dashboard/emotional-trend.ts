import { withLang, withLangInit } from "@/lib/withLang";

export const fetchEmotionalTrend = async (adminId: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/89cea8b1-d3da-42c3-9de7-fdf18ac55bf6`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch emotional trend data");
  }
  return data;
};
