from app.agent.state import AgentResult
from app.agent.tools import AgentTools
from app.schemas.chat import IntentState


class GuideAgent:
    def __init__(self) -> None:
        self.tools = AgentTools()

    async def run(self, message: str, conversation_id: str) -> AgentResult:
        intent = IntentState(intent="product_consultation")
        await self.tools.search_knowledge(message)
        return AgentResult(
            answer=(
                "This is the scaffolded guide response. "
                "RAG retrieval, product recommendation, and LLM generation will be implemented next."
            ),
            intent=intent,
        )

