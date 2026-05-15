import type { ProductCardData } from "./product";

export interface ChatRequest {
  conversation_id?: string | null;
  message: string;
  image_ids: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  products?: ProductCardData[];
}

export interface StreamEvent {
  event: "message_delta" | "product_cards" | "citation" | "done" | "error";
  text?: string | null;
  products?: ProductCardData[];
  message_id?: string | null;
}

