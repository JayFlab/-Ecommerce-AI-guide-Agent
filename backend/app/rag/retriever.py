from pydantic import BaseModel


class RetrievedChunk(BaseModel):
    chunk_id: str
    document_id: str
    text: str
    score: float


class Retriever:
    async def retrieve(self, query: str, top_k: int = 5) -> list[RetrievedChunk]:
        return []

