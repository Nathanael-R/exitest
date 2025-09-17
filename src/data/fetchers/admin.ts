export const fetchTotalStudents = async () => {
  const response = await fetch(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/d8924681-8d5a-4ea9-bce0-fd6f56402384",
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    }
  );
  const data = await response.json();
  console.log("Fetched total students data:", data);
  if (!response.ok) {
    throw new Error("Failed to fetch total students");
  }
  return data;
};
