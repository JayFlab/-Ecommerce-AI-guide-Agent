export interface DocumentItem {
  document_id: string;
  filename: string;
  status: string;
  chunk_count: number;
  error_message?: string | null;
}

