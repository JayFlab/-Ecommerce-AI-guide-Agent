from uuid import uuid4

from app.agent.graph import GuideAgent
from app.schemas.chat import ChatRequest, ChatResponse, IntentState, StreamEvent


class ChatService:
    def __init__(self) -> None:
        self.agent = GuideAgent()

    async def chat(self, request: ChatRequest) -> ChatResponse:
        conversation_id = request.conversation_id or str(uuid4())
        result = await self.agent.run(request.message, conversation_id=conversation_id)
        return ChatResponse(
            conversation_id=conversation_id,
            message_id=str(uuid4()),
            answer=result.answer,
            intent=result.intent,
            products=result.products,
            citations=result.citations,
        )

    async def stream_chat(self, request: ChatRequest):
        response = await self.chat(request)
        for token in response.answer.split(" "):
            yield StreamEvent(event="message_delta", text=f"{token} ")
        if response.products:
            yield StreamEvent(event="product_cards", products=response.products)
        yield StreamEvent(event="done", message_id=response.message_id)

