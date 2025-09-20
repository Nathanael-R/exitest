export const fetchStudentEmotionalJourney = async (user_id: string, adminId: string) => {
  const response = await fetch(
    `https://n8n-nzgas-u27047.vm.elestio.app/webhook/c64127bf-b799-440c-8b74-a8139aafdd56`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id, adminId }),
    }
  );
  const data = await response.json();
  console.log("emotional journey data", data);
  if (!response.ok) {
    throw new Error("Failed to fetch emotional journey data");
  }
  return data;
};
