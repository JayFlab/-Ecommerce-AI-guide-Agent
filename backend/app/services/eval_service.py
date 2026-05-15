from uuid import uuid4

from app.schemas.eval import EvalRunResponse, EvalSummaryResponse


class EvalService:
    async def run(self) -> EvalRunResponse:
        return EvalRunResponse(eval_run_id=str(uuid4()), status="running")

    async def summary(self) -> EvalSummaryResponse:
        return EvalSummaryResponse(status="empty", metrics={})

