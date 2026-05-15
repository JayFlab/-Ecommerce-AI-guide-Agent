import { Upload } from "lucide-react";
import { useState } from "react";

import { uploadDocument } from "../api/documents";

export function UploadPanel() {
  const [status, setStatus] = useState("idle");

  async function handleFile(file: File) {
    setStatus("uploading");
    try {
      const result = await uploadDocument(file);
      setStatus(result.status);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section className="side-section">
      <div className="section-title">
        <Upload size={16} />
        <h2>Knowledge</h2>
      </div>
      <label className="upload-box">
        <input
          type="file"
          accept=".pdf,.docx,.txt,.md,image/png,image/jpeg,image/webp"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void handleFile(file);
          }}
        />
        <span>Upload product docs</span>
      </label>
      <p className="status-line">Status: {status}</p>
    </section>
  );
}

