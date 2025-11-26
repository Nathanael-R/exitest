import { withLang, withLangInit } from "@/lib/withLang";

export const fetchTopTopics = async (adminId: string) => {
  const response = await fetch(
    withLang(
      `https://n8n-nzgas-u27047.vm.elestio.app/webhook/8e0d0b3d-b3dc-4ba7-8cc2-4be077e77db1`
    ),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top challenges data");
  }
  return data;
};


export const fetchTopChallenges = async (adminId: string) => {
  const response = await fetch(
    withLang(
      `https://n8n-nzgas-u27047.vm.elestio.app/webhook/admin-top-challenges`
    ),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top challenges data");
  }
  return data;
};
