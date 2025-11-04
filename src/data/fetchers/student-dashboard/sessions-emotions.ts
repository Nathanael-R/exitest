import { withLang } from "@/lib/withLang";
import type { FetchStudentSessionsEmotionsResponse } from "@/types/data/student";

// POST webhook expects { user_id } and returns array of sessions with emotions
export async function fetchStudentSessionsEmotions(user_id: string) {
	const url = withLang(
		"https://n8n-nzgas-u27047.vm.elestio.app/webhook/emotional-insight"
	);
	const res = await fetch(url, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ user_id }),
	});
	// API may return either the object directly or wrapped in an array (e.g., n8n default)
	const raw = await res.json();
	if (!res.ok) throw new Error("Failed to fetch sessions emotions");

	let item: FetchStudentSessionsEmotionsResponse;
	if (Array.isArray(raw)) {
		item = raw[0] as FetchStudentSessionsEmotionsResponse;
	} else {
		item = raw as FetchStudentSessionsEmotionsResponse;
	}
	return item;
}

export default fetchStudentSessionsEmotions;
