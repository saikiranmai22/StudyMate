
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MessageSquare,
  Plus,
  FileText,
  X,
} from "lucide-react";

import {
  getConversations,
  createConversation,
} from "../services/conversationService";

import { getDocuments } from "../services/documentService";
import { getWorkspaceById } from "../services/workspaceService";

import type { Conversation } from "../types/conversation";
import type { Document } from "../types/document";
import type { Workspace } from "../types/workspace";

export default function WorkspaceConversations() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();

  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [selectedDocumentIds, setSelectedDocumentIds] = useState<number[]>([]);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const id = Number(workspaceId);

  useEffect(() => {
    if (!workspaceId || !Number.isInteger(id) || id <= 0) {
      setError("Invalid workspace.");
      setLoading(false);
      return;
    }

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [workspaceData, conversationData, documentData] =
          await Promise.all([
            getWorkspaceById(id),
            getConversations(id),
            getDocuments(id),
          ]);

        setWorkspace(workspaceData);
        setConversations(conversationData);
        setDocuments(documentData);
      } catch {
        setError("Unable to load workspace conversations.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id, workspaceId]);

  const completedDocuments = documents.filter(
    (document) => document.status === "COMPLETED"
  );

  function toggleDocument(documentId: number) {
    setSelectedDocumentIds((current) =>
      current.includes(documentId)
        ? current.filter((id) => id !== documentId)
        : [...current, documentId]
    );
  }

  function openCreateModal() {
    setTitle("");
    setSelectedDocumentIds([]);
    setCreateError("");
    setShowModal(true);
  }

  async function handleCreateConversation() {
    if (selectedDocumentIds.length === 0) {
      setCreateError("Select at least one completed PDF.");
      return;
    }

    try {
      setCreating(true);
      setCreateError("");

      const newConversation = await createConversation(id, {
        title: title.trim() || undefined,
        documentIds: selectedDocumentIds,
      });

      setConversations((current) => [
        newConversation,
        ...current,
      ]);

      setShowModal(false);

      // The chat page will be implemented in the next task.
      // For now, the new conversation remains visible in this list.
    } catch {
      setCreateError("Unable to create conversation. Please try again.");
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return <div className="page-loading">Loading conversations...</div>;
  }

  if (error) {
    return (
      <div className="page-error">
        <p>{error}</p>
        <button
          className="btn"
          onClick={() => navigate(`/workspaces/${id}`)}
        >
          Back to workspace
        </button>
      </div>
    );
  }

  return (
    <div className="workspace-conversations-page">
      <button
        className="back-button"
        onClick={() => navigate(`/workspaces/${id}`)}
      >
        <ArrowLeft size={17} />
        Back to workspace
      </button>

      <div className="conversations-heading">
        <div>
          <h1>AI Conversations</h1>
          <p>
            {workspace?.name} · Chat with your uploaded study materials.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={openCreateModal}
        >
          <Plus size={17} />
          New conversation
        </button>
      </div>

      {conversations.length === 0 ? (
        <div className="workspace-empty">
          <MessageSquare size={32} />
          <h3>No conversations yet</h3>
          <p>
            Create a conversation and choose the PDFs you want the AI
            to use.
          </p>
          <button
            className="btn btn-primary"
            onClick={openCreateModal}
          >
            Create your first conversation
          </button>
        </div>
      ) : (
        <div className="conversations-grid">
          {conversations.map((conversation) => (
            <div className="conversation-card" key={conversation.id}>
              <div className="conversation-card-icon">
                <MessageSquare size={20} />
              </div>

              <div className="conversation-card-content">
                <h3>{conversation.title}</h3>

                <p>
                  {conversation.messageCount} messages
                </p>

                <div className="conversation-document-list">
                  {conversation.selectedDocuments?.map((document) => (
                    <span key={document.id}>
                      <FileText size={13} />
                      {document.originalFilename}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => !creating && setShowModal(false)}
        >
          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>New conversation</h2>
                <p>Choose the PDFs for this conversation.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
                disabled={creating}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <label htmlFor="conversation-title">
              Conversation title
            </label>

            <input
              id="conversation-title"
              type="text"
              placeholder="e.g. Understanding Java Collections"
              value={title}
              maxLength={200}
              onChange={(event) => setTitle(event.target.value)}
            />

            <h3>Select source PDFs</h3>

            {completedDocuments.length === 0 ? (
              <p>No completed PDFs are available in this workspace.</p>
            ) : (
              <div className="conversation-document-options">
                {completedDocuments.map((document) => (
                  <label
                    className="conversation-document-option"
                    key={document.id}
                  >
                    <input
                      type="checkbox"
                      checked={selectedDocumentIds.includes(document.id)}
                      onChange={() => toggleDocument(document.id)}
                    />

                    <FileText size={18} />

                    <span>{document.originalFilename}</span>
                  </label>
                ))}
              </div>
            )}

            {createError && (
              <p className="form-error">{createError}</p>
            )}

            <div className="modal-actions">
              <button
                className="btn"
                onClick={() => setShowModal(false)}
                disabled={creating}
              >
                Cancel
              </button>

              <button
                className="btn btn-primary"
                onClick={handleCreateConversation}
                disabled={creating || completedDocuments.length === 0}
              >
                {creating ? "Creating..." : "Create conversation"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
