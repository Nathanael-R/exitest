import { withLang } from "@/lib/withLang";
import type { FetchStudentSessionsEmotionsResponse } from "@/types/data/student";

// POST webhook expects { user_id } and returns array of sessions with emotions
export async function fetchStudentSessionsEmotions(user_id: string) {
	const url = withLang(
		"https://n8n-nzgas-u27047.vm.elestio.app/webhook/08cf87e8-ee4d-49f7-b503-41bd9a2a02e1"
	);
	const res = await fetch(url, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ user_id }),
	});
	const data = (await res.json()) as FetchStudentSessionsEmotionsResponse;
	if (!res.ok) throw new Error("Failed to fetch sessions emotions");
	console.log("Fetched sessions emotions:", data);
	return data;
}

export default fetchStudentSessionsEmotions;
