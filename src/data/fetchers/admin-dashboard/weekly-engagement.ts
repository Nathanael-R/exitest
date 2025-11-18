import { withLang, withLangInit } from "@/lib/withLang";

export const fetchStudentsWeeklyProgress = async (adminId: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/1855d24e-68bc-4102-860c-03273b46eae7`),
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
