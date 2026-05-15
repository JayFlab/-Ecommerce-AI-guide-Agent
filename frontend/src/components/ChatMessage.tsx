import type { ChatMessage as ChatMessageType } from "../types/chat";
import { ProductCard } from "./ProductCard";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  return (
    <section className={`message message-${message.role}`}>
      <div className="message-bubble">{message.content}</div>
      {message.products?.length ? (
        <div className="product-grid">
          {message.products.map((product) => (
            <ProductCard key={product.product_id} product={product} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

