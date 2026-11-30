
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  LoaderCircle,
  Send,
  Sparkles,
  BookmarkPlus,
  Check,
} from "lucide-react";

import {
  getMessages,
  sendMessage,
} from "../services/conversationService";

import type { Message } from "../types/conversation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { saveAiResponseAsNote } from "../services/noteService";

export default function WorkspaceConversationChat() {
  const { workspaceId, conversationId } = useParams<{
    workspaceId: string;
    conversationId: string;
  }>();

  const navigate = useNavigate();

  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const workspaceNumber = Number(workspaceId);
  const conversationNumber = Number(conversationId);

  const [savingMessageId, setSavingMessageId] = useState<number | null>(null);

  const [savedMessageIds, setSavedMessageIds] = useState<Set<number>>(
    new Set()
  );

  const [noteSaveFeedback, setNoteSaveFeedback] = useState<{
    messageId: number;
    text: string;
    isError: boolean;
  } | null>(null);

  const [showSaveNoteModal, setShowSaveNoteModal] = useState(false);
  const [noteTitle, setNoteTitle] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    if (
      !workspaceId ||
      !conversationId ||
      !Number.isInteger(workspaceNumber) ||
      !Number.isInteger(conversationNumber) ||
      workspaceNumber <= 0 ||
      conversationNumber <= 0
    ) {
      setError("Invalid conversation.");
      setLoading(false);
      return;
    }

    let active = true;

    async function loadMessages() {
      try {
        setLoading(true);
        setError("");

        const data = await getMessages(conversationNumber);

        if (active) {
          setMessages(data);
        }
      } catch {
        if (active) {
          setError("Unable to load conversation messages.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadMessages();

    return () => {
      active = false;
    };
  }, [workspaceId, conversationId, workspaceNumber, conversationNumber]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, sending]);

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || sending) {
      return;
    }

    try {
      setSending(true);
      setError("");
      setQuestion("");

      // Display the user's message immediately.
      const temporaryMessage: Message = {
        id: Date.now(),
        role: "USER",
        content: trimmedQuestion,
        sources: null,
        createdAt: new Date().toISOString(),
      };

      setMessages((current) => [...current, temporaryMessage]);

      // Send the question to the backend.
      await sendMessage(conversationNumber, trimmedQuestion);

      // Reload messages so we display the persisted user and AI messages.
      const updatedMessages = await getMessages(conversationNumber);
      setMessages(updatedMessages);
    } catch {
      setError(
        "Unable to get an AI response. Please try again."
      );

      // Reload in case the backend saved the user message
      // before the AI request failed.
      try {
        const updatedMessages = await getMessages(conversationNumber);
        setMessages(updatedMessages);
      } catch {
        // Keep the currently displayed messages if refresh also fails.
      }
    } finally {
      setSending(false);
    }
  }

    function openSaveNoteModal(message: Message) {
      setSelectedMessage(message);
      setNoteTitle("");
      setShowSaveNoteModal(true);
    }

    async function handleSaveAsNote() {
      if (!selectedMessage || !noteTitle.trim()) {
        return;
      }

      try {
        setSavingMessageId(selectedMessage.id);

        await saveAiResponseAsNote(
          selectedMessage.id,
          noteTitle.trim()
        );

        setSavedMessageIds((current) => {
          const updated = new Set(current);
          updated.add(selectedMessage.id);
          return updated;
        });

        setNoteSaveFeedback({
          messageId: selectedMessage.id,
          text: "Saved to Workspace Notes!",
          isError: false,
        });

        setShowSaveNoteModal(false);
        setSelectedMessage(null);
        setNoteTitle("");
      } catch (error) {
        console.error("Save AI response error:", error);

        setNoteSaveFeedback({
          messageId: selectedMessage.id,
          text: "Unable to save this response.",
          isError: true,
        });
      } finally {
        setSavingMessageId(null);
      }
    }

  function formatPageRange(pageStart: number, pageEnd: number) {
    return pageStart === pageEnd
      ? `Page ${pageStart}`
      : `Pages ${pageStart}–${pageEnd}`;
  }

  if (loading) {
    return (
      <div className="chat-page-loading">
        <LoaderCircle className="chat-spinner" size={24} />
        Loading conversation...
      </div>
    );
  }

  if (error && messages.length === 0) {
    return (
      <div className="chat-page-error">
        <p>{error}</p>
        <button
          className="chat-back-button"
          onClick={() =>
            navigate(`/workspaces/${workspaceNumber}/conversations`)
          }
        >
          <ArrowLeft size={17} />
          Back to conversations
        </button>
      </div>
    );
  }

  return (
    <div className="chat-page">
      <header className="chat-header">
        <button
          className="chat-back-button"
          onClick={() =>
            navigate(`/workspaces/${workspaceNumber}/conversations`)
          }
          aria-label="Back to conversations"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="chat-header-icon">
          <Sparkles size={19} />
        </div>

        <div className="chat-header-info">
          <h1>AI Study Assistant</h1>
          <p>Your workspace conversation</p>
        </div>
      </header>

      <main className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-welcome">
            <div className="chat-welcome-icon">
              <Sparkles size={30} />
            </div>

            <h2>What would you like to learn?</h2>

            <p>
              Ask a question about your selected PDFs.
              StudyMate will retrieve relevant passages and
              provide an answer with source references.
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isAssistant = message.role === "ASSISTANT";

            const uniqueSources = Array.from(
                new Map(
                  (message.sources ?? []).map((source) => [
                    `${source.documentName}-${source.pageStart}-${source.pageEnd}`,
                    source,
                  ])
                ).values()
              );

            return (
              <div
                className={`chat-message-row ${
                  isAssistant ? "assistant-row" : "user-row"
                }`}
                key={message.id}
              >
                {isAssistant && (
                  <div className="chat-message-avatar">
                    <Sparkles size={17} />
                  </div>
                )}

                <div
                  className={`chat-message ${
                    isAssistant
                      ? "chat-message-assistant"
                      : "chat-message-user"
                  }`}
                >
                  <div className="chat-message-role">
                    {isAssistant ? "StudyMate AI" : "You"}
                  </div>

                  <div className="chat-message-content">
                    {isAssistant ? (
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    ) : (
                      message.content
                    )}
                  </div>

                  {isAssistant && uniqueSources.length > 0 && (
                    <div className="chat-sources">
                      <div className="chat-sources-heading">
                        <FileText size={15} />
                        Sources
                      </div>

                      {uniqueSources.map((source, index) => (
                        <div
                          className="chat-source-item"
                          key={`${source.documentName}-${source.pageStart}-${source.pageEnd}-${index}`}
                        >
                          <FileText size={15} />

                          <div className="chat-source-info">
                            <span className="chat-source-name">
                              {source.documentName}
                            </span>

                            <span className="chat-source-page">
                              {formatPageRange(
                                source.pageStart,
                                source.pageEnd
                              )}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
              {isAssistant && (
                <div className="chat-save-note-section">
                  <button
                    type="button"
                    className="chat-save-note-button"
                    onClick={() => openSaveNoteModal(message)}
                    disabled={
                      savingMessageId !== null ||
                      savedMessageIds.has(message.id)
                    }
                  >
                    {savedMessageIds.has(message.id) ? (
                      <>
                        <Check size={15} />
                        Saved to Notes
                      </>
                    ) : savingMessageId === message.id ? (
                      <>
                        <LoaderCircle size={15} className="chat-spinner" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <BookmarkPlus size={15} />
                        Save as Note
                      </>
                    )}
                  </button>

                  {noteSaveFeedback?.messageId === message.id && (
                    <span
                      className={
                        noteSaveFeedback.isError
                          ? "chat-note-error"
                          : "chat-note-success"
                      }
                    >
                      {noteSaveFeedback.text}
                    </span>
                  )}
                </div>
              )}
                </div>
              </div>
            );
          })
        )}

        {sending && (
          <div className="chat-message-row assistant-row">
            <div className="chat-message-avatar">
              <Sparkles size={17} />
            </div>

            <div className="chat-message chat-message-assistant chat-thinking">
              <LoaderCircle size={17} className="chat-spinner" />
              <span>StudyMate is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {error && messages.length > 0 && (
        <div className="chat-inline-error">{error}</div>
      )}

      <footer className="chat-input-area">
        <form onSubmit={handleSendMessage} className="chat-input-form">
          <textarea
            className="chat-input"
            placeholder="Ask anything about your documents..."
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            rows={1}
            disabled={sending}
          />

          <button
            type="submit"
            className="chat-send-button"
            disabled={!question.trim() || sending}
            aria-label="Send message"
          >
            {sending ? (
              <LoaderCircle size={19} className="chat-spinner" />
            ) : (
              <Send size={19} />
            )}
          </button>
        </form>

        <p className="chat-input-hint">
          Enter to send · Shift + Enter for a new line
        </p>
      </footer>
      {showSaveNoteModal && (
        <div className="note-modal-overlay">
          <div className="note-modal">
            <div className="note-modal-header">
              <div>
                <span className="note-modal-eyebrow">STUDYMATE NOTES</span>
                <h2>Save as a note</h2>
              </div>

              <button
                className="note-modal-close"
                onClick={() => setShowSaveNoteModal(false)}
                disabled={savingMessageId !== null}
              >
                ×
              </button>
            </div>

            <p>Give this AI response a title so you can find it later.</p>

            <label htmlFor="ai-note-title">Note title</label>

            <input
              id="ai-note-title"
              type="text"
              placeholder="e.g. Understanding RAG"
              value={noteTitle}
              maxLength={200}
              onChange={(e) => setNoteTitle(e.target.value)}
              autoFocus
            />

            <div className="note-modal-actions">
              <button
                className="note-modal-cancel"
                onClick={() => setShowSaveNoteModal(false)}
                disabled={savingMessageId !== null}
              >
                Cancel
              </button>

              <button
                className="note-modal-save"
                onClick={handleSaveAsNote}
                disabled={!noteTitle.trim() || savingMessageId !== null}
              >
                {savingMessageId !== null ? "Saving..." : "Save note"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
