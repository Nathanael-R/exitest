import { withLang, withLangInit } from "@/lib/withLang";

export const fetchAllStudents = async (adminId: string) => {
  const response = await fetch(
    withLang(`https://n8n-nzgas-u27047.vm.elestio.app/webhook/f63c75b3-f764-4b46-8fa5-1fcc014c1575`),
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
