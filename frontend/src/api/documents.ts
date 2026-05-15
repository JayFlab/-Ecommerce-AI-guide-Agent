import { API_BASE, getJson } from "./client";
import type { DocumentItem } from "../types/document";

export function listDocuments() {
  return getJson<DocumentItem[]>("/documents");
}

export async function uploadDocument(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch(`${API_BASE}/documents/upload`, {
    method: "POST",
    body: formData
  });
  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }
  return response.json() as Promise<{ document_id: string; status: string }>;
}

