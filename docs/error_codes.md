# Error Codes

| Code | HTTP | Meaning | User-facing handling |
|---|---:|---|---|
| `INTERNAL_ERROR` | 500 | Unexpected backend error | Show retry option and trace ID |
| `VALIDATION_ERROR` | 422 | Invalid request payload | Highlight invalid fields |
| `DOCUMENT_UPLOAD_FAILED` | 400 | Document could not be stored | Ask user to retry or use supported format |
| `DOCUMENT_PROCESSING_FAILED` | 500 | Parsing, chunking, or embedding failed | Show failure reason in admin page |
| `LLM_UNAVAILABLE` | 503 | Model provider timed out or failed | Fall back to retrieved facts where possible |
| `RAG_NO_EVIDENCE` | 200 | Retrieval had insufficient evidence | Tell user information is missing |
| `UNAUTHORIZED` | 401 | Missing or invalid credentials | Ask user to sign in |
| `FORBIDDEN` | 403 | Role does not allow operation | Hide or disable admin action |

