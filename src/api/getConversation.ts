import { TAVUS_API_KEY } from "@/config";
import { IConversation } from "../types";

/**
 * Fetches conversation details by its ID.
 * @param conversationId - The ID of the conversation to fetch.
 * @returns A promise that resolves to the conversation details.
 */
export async function getConversation(conversationId: string): Promise<IConversation> {
  try {
    const response = await fetch(`https://tavusapi.com/v2/conversations/${conversationId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": TAVUS_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching conversation:", error);
    throw error;
  }
}
