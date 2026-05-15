import { useState } from "react";

import type { ChatMessage } from "../types/chat";

export function useConversationStore() {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  return {
    conversationId,
    setConversationId,
    messages,
    setMessages
  };
}

