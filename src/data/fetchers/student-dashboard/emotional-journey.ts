export const fetchStudentEmotionalJourney = async (user_id: string, adminId: string) => {
  const response = await fetch(
    `https://n8n-nzgas-u27047.vm.elestio.app/webhook/89cea8b1-d3da-42c3-9de7-fdf18ac55bf6`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id, adminId }),
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch emotional journey data");
  }
  return data;
};
