
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Upload,
  MessageSquare,
  NotebookPen,
  ArrowUpRight,
} from "lucide-react";

import { getWorkspaceById } from "../services/workspaceService";
import {
  getDocuments,
  uploadDocument,
} from "../services/documentService";

import type { Workspace } from "../types/workspace";
import type { Document } from "../types/document";

export default function WorkspaceDetails() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [error, setError] = useState("");
  const [uploadMessage, setUploadMessage] = useState("");

  const id = Number(workspaceId);

  useEffect(() => {
    if (!workspaceId || !Number.isInteger(id) || id <= 0) {
      setError("Invalid workspace.");
      setLoading(false);
      return;
    }

    async function loadWorkspace() {
      try {
        setLoading(true);
        setError("");

        const [workspaceData, documentData] = await Promise.all([
          getWorkspaceById(id),
          getDocuments(id),
        ]);

        setWorkspace(workspaceData);
        setDocuments(documentData);
      } catch {
        setError("Unable to load this workspace.");
      } finally {
        setLoading(false);
      }
    }

    loadWorkspace();
  }, [id, workspaceId]);

  async function handleFileChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setUploadMessage("");

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please select a PDF file.");
      event.target.value = "";
      return;
    }

    const maxSize = 20 * 1024 * 1024;

    if (file.size > maxSize) {
      setError("File size must not exceed 20 MB.");
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(0);

      const uploadedDocument = await uploadDocument(
        id,
        file,
        (progress) => setUploadProgress(progress)
      );

      setDocuments((current) => [
        uploadedDocument,
        ...current,
      ]);

      setUploadMessage(
        "PDF uploaded successfully. Document processing may take a moment."
      );
    } catch {
      setError("PDF upload failed. Please try again.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
      event.target.value = "";
    }
  }

  function formatFileSize(bytes: number) {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  if (loading) {
    return <div className="workspace-state">Loading workspace...</div>;
  }

  if (error && !workspace) {
    return (
      <div className="workspace-state error-state">
        <p>{error}</p>
        <button
          className="btn"
          onClick={() => navigate("/workspaces")}
        >
          Back to workspaces
        </button>
      </div>
    );
  }

  if (!workspace) return null;

  return (
    <div className="workspace-details-page">
      <button
        className="workspace-back-button"
        onClick={() => navigate("/workspaces")}
      >
        <ArrowLeft size={17} />
        Back to workspaces
      </button>

      <div className="workspace-details-header">
        <div>
          <span className="workspace-eyebrow">YOUR STUDY SPACE</span>
          <h1>{workspace.name}</h1>
          <p>
            {workspace.description ||
              "Your personal study workspace."}
          </p>
        </div>
      </div>

      <section className="documents-section">
        <div className="documents-heading">
          <div>
            <h2>Study materials</h2>
            <p>
              Upload and manage the PDFs you want to study with AI.
            </p>
          </div>

          <button
            className="btn btn-primary workspace-upload-button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Upload size={17} />
            {uploading ? "Uploading..." : "Upload PDF"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            hidden
            onChange={handleFileChange}
          />
        </div>

        {uploading && (
          <div className="upload-progress">
            <span>Uploading PDF... {uploadProgress}%</span>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {error && <p className="document-message error-message">{error}</p>}

        {uploadMessage && (
          <p className="document-message success-message">
            {uploadMessage}
          </p>
        )}

        {documents.length === 0 ? (
          <div className="documents-empty">
            <div className="documents-empty-icon">
              <FileText size={27} />
            </div>
            <h3>No study materials yet</h3>
            <p>
              Upload your first PDF to start asking questions and
              learning with AI.
            </p>
          </div>
        ) : (
          <div className="document-list">
            {documents.map((document) => (
              <div className="document-item" key={document.id}>
                <FileText size={21} />

                <div className="document-info">
                  <strong>{document.originalFilename}</strong>
                  <span>
                    {formatFileSize(document.fileSizeBytes)}
                    {document.pageCount != null &&
                      ` · ${document.pageCount} pages`}
                  </span>
                </div>

                <span
                  className={`document-status document-status-${document.status.toLowerCase()}`}
                >
                  {document.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="workspace-features">
        <button
          className="workspace-feature-card"
          onClick={() =>
            navigate(`/workspaces/${id}/conversations`)
          }
        >
          <div className="workspace-feature-top">
            <div className="workspace-feature-icon-box">
              <MessageSquare size={22} />
            </div>
            <ArrowUpRight size={19} className="feature-arrow" />
          </div>

          <h3>AI Conversations</h3>
          <p>
            Chat with your AI study assistant. Ask questions and
            understand information across your selected PDFs.
          </p>

          <span className="workspace-feature-action">
            Explore conversations <span>→</span>
          </span>
        </button>

        <button
          className="workspace-feature-card"
          onClick={() => navigate(`/workspaces/${id}/notes`)}
        >
          <div className="workspace-feature-top">
            <div className="workspace-feature-icon-box">
              <NotebookPen size={22} />
            </div>
            <ArrowUpRight size={19} className="feature-arrow" />
          </div>

          <h3>Workspace Notes</h3>
          <p>
            Keep important concepts, explanations and study notes
            organised in one place.
          </p>

          <span className="workspace-feature-action">
            Explore notes <span>→</span>
          </span>
        </button>
      </section>
    </div>
  );
}
