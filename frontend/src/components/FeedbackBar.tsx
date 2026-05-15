import { ThumbsDown, ThumbsUp } from "lucide-react";

import { sendFeedback } from "../api/feedback";

interface FeedbackBarProps {
  messageId?: string | null;
}

export function FeedbackBar({ messageId }: FeedbackBarProps) {
  if (!messageId) return null;

  return (
    <div className="feedback-bar">
      <button title="Helpful" onClick={() => void sendFeedback(messageId, "up")}>
        <ThumbsUp size={16} />
      </button>
      <button title="Not helpful" onClick={() => void sendFeedback(messageId, "down")}>
        <ThumbsDown size={16} />
      </button>
    </div>
  );
}

