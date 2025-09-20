import { CONVERSAION_WEBHOOK_URL } from "@/config";
import { TAVUS_API_KEY } from "@/config";
import { IAgent, IConversation } from "@/types";

interface ICreateConversationProps {
  context: string;
  agent: IAgent;
  language: string;
  greenscreenEnabled: boolean;
}

export const createConversation = async (
  inputs: ICreateConversationProps
): Promise<IConversation> => {
  const { context, agent, language, greenscreenEnabled } = inputs;
  try {
    const finalContext = agent.conversational_context
      ? `${agent.conversational_context} ${context || ""}`
      : context || null;

    const body = {
      conversational_context: finalContext,
      persona_id: agent.persona_id,
      memory_stores: agent.memory_stores || [],
      custom_greeting: agent.custom_greeting || "",
      properties: {
        aws_assume_role_arn: "arn:aws:iam::155290702575:role/tavuscvirecording",
        recording_s3_bucket_region: "eu-north-1",
        recording_s3_bucket_name: "exideus-recordings",
        enable_recording: true,
        apply_greenscreen: greenscreenEnabled,
        participant_left_timeout: 60,
        participant_absent_timeout: 1200,
        language: language || "multilingual",
        enable_closed_captions: true,
        ...agent.properties
      },
      webhook_url: CONVERSAION_WEBHOOK_URL,
    };

    console.log("Create Conversation With:", body);
    const response = await fetch("https://tavusapi.com/v2/conversations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": TAVUS_API_KEY,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};
