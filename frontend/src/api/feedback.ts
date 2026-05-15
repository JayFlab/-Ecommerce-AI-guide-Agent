import { postJson } from "./client";

export function sendFeedback(messageId: string, rating: "up" | "down") {
  return postJson<{ success: boolean }, { message_id: string; rating: "up" | "down" }>(
    "/feedback",
    { message_id: messageId, rating }
  );
}

