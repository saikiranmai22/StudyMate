
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  FileText,
  MessageSquare,
  Plus,
  Sparkles,
  X,
  Trash2,
} from "lucide-react";

import {
  getConversations,
  createConversation,
  deleteConversation,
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

  const [conversationToDelete, setConversationToDelete] =
    useState<Conversation | null>(null);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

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

  function closeModal() {
    if (!creating) {
      setShowModal(false);
    }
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

      setConversations((current) => [newConversation, ...current]);
      setShowModal(false);

      navigate(
        `/workspaces/${id}/conversations/${newConversation.id}`
      );
    } catch {
      setCreateError("Unable to create conversation. Please try again.");
    } finally {
      setCreating(false);
    }
  }

    async function handleDeleteConversation() {
      if (!conversationToDelete || deleting) return;

      try {
        setDeleting(true);
        setDeleteError("");

        await deleteConversation(conversationToDelete.id);

        setConversations((current) =>
          current.filter(
            (conversation) => conversation.id !== conversationToDelete.id)
        );

        setConversationToDelete(null);
      } catch {
        setDeleteError("Unable to delete this conversation. Please try again.");
      } finally {
        setDeleting(false);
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
    <div className="conversations-page">
      <button
        className="conversations-back-button"
        onClick={() => navigate(`/workspaces/${id}`)}
      >
        <ArrowLeft size={17} />
        <span>Back to workspace</span>
      </button>

      <div className="conversations-page-header">
        <div className="conversations-heading-content">
          <div className="conversations-eyebrow">
            <Sparkles size={14} />
            STUDY WORKSPACE
          </div>

          <h1>AI Conversations</h1>

          <p>
            Chat with your study materials in{" "}
            <strong>{workspace?.name}</strong>.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary conversations-create-button"
          onClick={openCreateModal}
        >
          <Plus size={18} />
          New conversation
        </button>
      </div>

      <div className="conversations-section-heading">
        <div>
          <h2>Your conversations</h2>
          <p>
            {conversations.length}{" "}
            {conversations.length === 1 ? "conversation" : "conversations"}
          </p>
        </div>
      </div>

      {conversations.length === 0 ? (
        <div className="conversations-empty-state">
          <div className="conversations-empty-icon">
            <MessageSquare size={27} />
          </div>

          <h3>Your study conversations start here</h3>

          <p>
            Create a conversation, select your completed PDFs, and ask
            questions about their content.
          </p>

          <span className="conversations-empty-hint">
            You can select multiple PDFs for one conversation.
          </span>
        </div>
      ) : (
        <div className="conversations-grid">
          {conversations.map((conversation) => (
            <div className="conversation-card" key={conversation.id}>
              <button
                type="button"
                className="conversation-card-open"
                onClick={() =>
                  navigate(
                    `/workspaces/${id}/conversations/${conversation.id}`
                  )
                }
              >
                <div className="conversation-card-top">
                  <div className="conversation-card-icon">
                    <MessageSquare size={20} />
                  </div>

                  <ArrowUpRight
                    className="conversation-card-arrow"
                    size={18}
                  />
                </div>

                <h3>{conversation.title}</h3>

                <p className="conversation-message-count">
                  {conversation.messageCount} messages
                </p>

                <div className="conversation-card-divider" />

                <div className="conversation-document-list">
                  {conversation.selectedDocuments?.length ? (
                    conversation.selectedDocuments.map((document) => (
                      <span key={document.id}>
                        <FileText size={13} />
                        {document.originalFilename}
                      </span>
                    ))
                  ) : (
                    <span>No source documents</span>
                  )}
                </div>
              </button>

              <button
                type="button"
                className="conversation-delete-button"
                aria-label={`Delete ${conversation.title}`}
                title="Delete conversation"
                onClick={() => {
                  setDeleteError("");
                  setConversationToDelete(conversation);
                }}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div
          className="conversation-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="conversation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="conversation-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="conversation-modal-header">
              <div>
                <div className="conversation-modal-icon">
                  <Sparkles size={19} />
                </div>

                <h2 id="conversation-modal-title">
                  Create a conversation
                </h2>

                <p>
                  Choose the study materials you want the AI to use.
                </p>
              </div>

              <button
                type="button"
                className="conversation-modal-close"
                onClick={closeModal}
                disabled={creating}
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="conversation-modal-body">
              <div className="conversation-form-group">
                <label htmlFor="conversation-title">
                  Conversation name
                  <span> (optional)</span>
                </label>

                <input
                  id="conversation-title"
                  type="text"
                  placeholder="e.g. Understanding Java Collections"
                  value={title}
                  maxLength={200}
                  onChange={(event) => setTitle(event.target.value)}
                />
              </div>

              <div className="conversation-document-heading">
                <div>
                  <h3>Select source PDFs</h3>
                  <p>
                    Choose one or more completed documents.
                  </p>
                </div>

                <span>{selectedDocumentIds.length} selected</span>
              </div>

              {completedDocuments.length === 0 ? (
                <div className="conversation-no-documents">
                  <FileText size={23} />
                  <p>No completed PDFs available.</p>
                  <span>
                    Upload and process a PDF in your workspace first.
                  </span>
                </div>
              ) : (
                <div className="conversation-document-options">
                  {completedDocuments.map((document) => {
                    const selected = selectedDocumentIds.includes(
                      document.id
                    );

                    return (
                      <label
                        className={`conversation-document-option ${
                          selected ? "selected" : ""
                        }`}
                        key={document.id}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleDocument(document.id)}
                        />

                        <div className="conversation-document-icon">
                          <FileText size={18} />
                        </div>

                        <span>{document.originalFilename}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {createError && (
                <p className="conversation-create-error">
                  {createError}
                </p>
              )}
            </div>

            <div className="conversation-modal-actions">
              <button
                type="button"
                className="conversation-cancel-button"
                onClick={closeModal}
                disabled={creating}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleCreateConversation}
                disabled={
                  creating ||
                  completedDocuments.length === 0
                }
              >
                {creating ? "Creating..." : "Create conversation"}
              </button>
            </div>
          </div>
        </div>
      )}
  {conversationToDelete && (
    <div
      className="conversation-modal-overlay"
      onClick={() => {
        if (!deleting) {
          setConversationToDelete(null);
          setDeleteError("");
        }
      }}
    >
      <div
        className="conversation-modal delete-conversation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-conversation-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="conversation-modal-header">
          <div>
            <div className="conversation-modal-icon delete-modal-icon">
              <Trash2 size={19} />
            </div>

            <h2 id="delete-conversation-title">
              Delete conversation?
            </h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{conversationToDelete.title}</strong>?
              All messages in this conversation will also be
              permanently deleted.
            </p>
          </div>

          <button
            type="button"
            className="conversation-modal-close"
            onClick={() => {
              setConversationToDelete(null);
              setDeleteError("");
            }}
            disabled={deleting}
            aria-label="Close modal"
          >
            <X size={19} />
          </button>
        </div>

        <div className="conversation-modal-body">
          <p className="delete-conversation-warning">
            Your workspace and uploaded PDFs will not be affected.
          </p>

          {deleteError && (
            <p className="conversation-create-error">
              {deleteError}
            </p>
          )}
        </div>

        <div className="conversation-modal-actions">
          <button
            type="button"
            className="conversation-cancel-button"
            onClick={() => {
              setConversationToDelete(null);
              setDeleteError("");
            }}
            disabled={deleting}
          >
            Cancel
          </button>

          <button
            type="button"
            className="conversation-confirm-delete-button"
            onClick={handleDeleteConversation}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete conversation"}
          </button>
        </div>
      </div>
    </div>
  )}
    </div>
  );
}
