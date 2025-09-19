import { TAVUS_API_KEY } from "../config";
export const endConversation = async (conversationId: string) => {
  try {
    const response = await fetch(
      `https://tavusapi.com/v2/conversations/${conversationId}/end`,
      {
        method: "POST",
        headers: {
          "x-api-key": TAVUS_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Failed to end conversation: ${response.status} ${errorText}`
      );
    }

    return null;
  } catch (error) {
    console.error("Error ending conversation:", error);
    throw error;
  }
};
