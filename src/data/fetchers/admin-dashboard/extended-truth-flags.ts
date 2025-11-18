import { withLang, withLangInit } from "@/lib/withLang";

export const fetchExtendedTruthFlags = async (adminId: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/49453d80-2a57-4f53-b607-2c5370888b2f`),
    withLangInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminId }),
    })
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch active students");
  }
  return data;
};
