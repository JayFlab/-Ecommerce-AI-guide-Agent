from pathlib import Path
from uuid import uuid4

from fastapi import BackgroundTasks, UploadFile

from app.core.config import settings
from app.schemas.document import DocumentResponse, DocumentUploadResponse
from app.workers.document_tasks import process_document


class KnowledgeService:
    async def upload(self, file: UploadFile, background_tasks: BackgroundTasks) -> DocumentUploadResponse:
        document_id = str(uuid4())
        upload_dir = Path(settings.upload_dir)
        upload_dir.mkdir(parents=True, exist_ok=True)
        target = upload_dir / f"{document_id}_{file.filename}"
        content = await file.read()
        target.write_bytes(content)
        background_tasks.add_task(process_document, document_id, str(target))
        return DocumentUploadResponse(document_id=document_id, status="processing")

    async def list_documents(self) -> list[DocumentResponse]:
        return []

