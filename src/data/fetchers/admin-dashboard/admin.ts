export const fetchTotalStudents = async () => {
  const response = await fetch(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/d8924681-8d5a-4ea9-bce0-fd6f56402384",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch total students");
  }
  return data;
};

export const fetchTotalSessions = async () => {
  const response = await fetch(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/0c264bd1-aa50-448d-88b0-737accb7b147",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch total sessions");
  }
  return data;
};

export const fetchActiveStudents = async () => {
  const response = await fetch(
    "https://n8n-nzgas-u27047.vm.elestio.app/webhook/970c6eff-d109-4220-b0ed-7bc623e7b2a1",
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

export const fetchStudentsProgressDistribution = async () => {
  const response = await fetch(
    `https://n8n-nzgas-u27047.vm.elestio.app/webhook/9e5a99a2-8689-4dde-a1ff-75ec24ddb184`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Failed to fetch active students");
  }
  return data[0];
};
