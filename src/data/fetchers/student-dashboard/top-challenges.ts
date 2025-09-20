export const fetchStudentsTopChallenges = async (user_id: string, adminId: string) => {
  const response = await fetch(
    `https://n8n-nzgas-u27047.vm.elestio.app/webhook/e2d7e746-cbb5-4ac2-87f4-939340c04685`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id, adminId }),
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch top challenges data");
  }
  return data;
};
