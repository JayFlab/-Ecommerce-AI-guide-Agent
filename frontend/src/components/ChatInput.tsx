import { ImagePlus, Send, Square } from "lucide-react";
import { FormEvent, useRef, useState } from "react";

interface ChatInputProps {
  isStreaming: boolean;
  onSend: (message: string) => void;
  onCancel: () => void;
  onImageSelected: (file: File) => void;
}

export function ChatInput({ isStreaming, onSend, onCancel, onImageSelected }: ChatInputProps) {
  const [value, setValue] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = value.trim();
    if (!message || isStreaming) return;
    setValue("");
    onSend(message);
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <button
        type="button"
        className="icon-button"
        title="Upload image"
        onClick={() => fileInputRef.current?.click()}
      >
        <ImagePlus size={18} />
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onImageSelected(file);
          event.currentTarget.value = "";
        }}
      />
      <textarea
        value={value}
        rows={1}
        placeholder="Ask for product advice, comparison, or buying help"
        onChange={(event) => setValue(event.target.value)}
      />
      {isStreaming ? (
        <button type="button" className="icon-button primary" title="Stop response" onClick={onCancel}>
          <Square size={18} />
        </button>
      ) : (
        <button type="submit" className="icon-button primary" title="Send message">
          <Send size={18} />
        </button>
      )}
    </form>
  );
}

