from pydantic import BaseModel


class LLMResult(BaseModel):
    text: str
    input_tokens: int = 0
    output_tokens: int = 0
    latency_ms: int = 0


class LLMClient:
    async def generate(self, prompt: str) -> LLMResult:
        return LLMResult(text="Mock LLM response.")

