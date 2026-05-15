from app.schemas.feedback import FeedbackCreate, FeedbackResponse


class FeedbackService:
    async def create_feedback(self, payload: FeedbackCreate) -> FeedbackResponse:
        return FeedbackResponse(success=True)

