export const fetchStudentsWeeklyProgress = async () => {
  const response = await fetch(
    `https://n8n-nzgas-u27047.vm.elestio.app/webhook/1855d24e-68bc-4102-860c-03273b46eae7`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch active students");
  }
  return data;
};
