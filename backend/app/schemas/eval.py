from pydantic import BaseModel


class EvalRunResponse(BaseModel):
    eval_run_id: str
    status: str


class EvalSummaryResponse(BaseModel):
    status: str
    metrics: dict[str, float]

