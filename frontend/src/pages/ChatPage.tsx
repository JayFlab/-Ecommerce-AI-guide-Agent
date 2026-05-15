import { Bot, ClipboardList } from "lucide-react";
import { useRef, useState } from "react";

import { streamChat } from "../api/chat";
import { ChatInput } from "../components/ChatInput";
import { ChatMessage } from "../components/ChatMessage";
import { FeedbackBar } from "../components/FeedbackBar";
import { UploadPanel } from "../components/UploadPanel";
import { useConversationStore } from "../stores/conversationStore";
import type { ProductCardData } from "../types/product";

export function ChatPage() {
  const { conversationId, setConversationId, messages, setMessages } = useConversationStore();
  const [isStreaming, setIsStreaming] = useState(false);
  const [lastAssistantId, setLastAssistantId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  async function handleSend(message: string) {
    const userMessage = { id: crypto.randomUUID(), role: "user" as const, content: message };
    const assistantId = crypto.randomUUID();
    setMessages((current) => [
      ...current,
      userMessage,
      { id: assistantId, role: "assistant", content: "", products: [] }
    ]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamChat(
        { conversation_id: conversationId, message, image_ids: [] },
        (event) => {
          if (event.event === "message_delta" && event.text) {
            setMessages((current) =>
              current.map((item) =>
                item.id === assistantId ? { ...item, content: item.content + event.text } : item
              )
            );
          }
          if (event.event === "product_cards" && event.products) {
            setMessages((current) =>
              current.map((item) =>
                item.id === assistantId
                  ? { ...item, products: event.products as ProductCardData[] }
                  : item
              )
            );
          }
          if (event.event === "done") {
            setLastAssistantId(event.message_id ?? assistantId);
            if (!conversationId) setConversationId("local-conversation");
          }
        },
        controller.signal
      );
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function handleCancel() {
    abortRef.current?.abort();
    setIsStreaming(false);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Bot size={22} />
          <div>
            <h1>AI Guide</h1>
            <p>Shopping assistant MVP</p>
          </div>
        </div>
        <UploadPanel />
        <section className="side-section">
          <div className="section-title">
            <ClipboardList size={16} />
            <h2>Evaluation</h2>
          </div>
          <p className="status-line">Metrics scaffold ready</p>
        </section>
      </aside>

      <section className="chat-panel">
        <header className="chat-header">
          <div>
            <h2>Shopping consultation</h2>
            <p>Grounded RAG answers, product cards, feedback loop</p>
          </div>
          <FeedbackBar messageId={lastAssistantId} />
        </header>

        <div className="message-list">
          {messages.length === 0 ? (
            <div className="empty-state">
              <h2>Start with a buying goal</h2>
              <p>Example: budget 3000, camera-first phone, student daily use.</p>
            </div>
          ) : (
            messages.map((message) => <ChatMessage key={message.id} message={message} />)
          )}
        </div>

        <ChatInput
          isStreaming={isStreaming}
          onSend={(message) => void handleSend(message)}
          onCancel={handleCancel}
          onImageSelected={() => undefined}
        />
      </section>
    </main>
  );
}

