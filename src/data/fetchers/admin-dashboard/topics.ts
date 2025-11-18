import { withLang, withLangInit } from "@/lib/withLang";

export const fetchTopEmotions = async (adminId: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/09ecb6c7-aa4e-4a1c-a8db-a8583a9d0404`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top emotions");
  }
  return data;
};

export const fetchTopTopics = async (adminId: string) => {
  const response = await fetch(
    `https://n8n-nzgas-u27047.vm.elestio.app/webhook/09ecb6c7-aa4e-4a1c-a8db-a8583a9d0404`,
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top topics");
  }
  return data;
};

