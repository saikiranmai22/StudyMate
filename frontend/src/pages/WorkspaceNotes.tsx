
import { useEffect, useState } from "react";
import {
  Plus,
  FileText,
  Trash2,
  Save,
  Clock,
  StickyNote,
  Search,
  Loader2,
} from "lucide-react";

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../services/noteService";

import type { Note } from "../types/note";
import RichTextEditor from "./RichTextEditor";
import "../styles/notes.css";


interface WorkspaceNotesProps {
  workspaceId: number;
}

export default function WorkspaceNotes({
  workspaceId,
}: WorkspaceNotesProps) {
    const getNotePreview = (html: string) => {
      return html
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, " ")
        .trim();
    };

  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getNotes(workspaceId);
      setNotes(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load notes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadNotes();
  }, [workspaceId]);

  const selectNote = (note: Note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
    setCreating(false);
  };

  const handleCreate = () => {
    setSelectedNote(null);
    setTitle("");
    setContent("");
    setCreating(true);
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      setError("Please enter both a title and note content.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (creating) {
        const newNote = await createNote(workspaceId, {
          title: title.trim(),
          content: content.trim(),
        });

        setNotes((prev) => [newNote, ...prev]);
        setSelectedNote(newNote);
        setCreating(false);
      } else if (selectedNote) {
        const updatedNote = await updateNote(selectedNote.id, {
          title: title.trim(),
          content: content.trim(),
        });

        setNotes((prev) =>
          prev
            .map((note) =>
              note.id === updatedNote.id ? updatedNote : note
            )
            .sort(
              (a, b) =>
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime()
            )
        );

        setSelectedNote(updatedNote);
      }
    } catch (err) {
      console.error(err);
      setError("Unable to save note. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    if (!selectedNote) return;

    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedNote || deleting) return;

    try {
      setDeleting(true);
      setError("");

      await deleteNote(selectedNote.id);

      setNotes((prev) =>
        prev.filter((note) => note.id !== selectedNote.id)
      );

      setSelectedNote(null);
      setTitle("");
      setContent("");
      setCreating(false);
      setShowDeleteModal(false);
    } catch (err) {
      console.error(err);
      setError("Unable to delete note. Please try again.");
      setShowDeleteModal(false);
    } finally {
      setDeleting(false);
    }
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const hasUnsavedChanges = creating
    ? title.trim().length > 0 || content.trim().length > 0
    : selectedNote !== null &&
      (title !== selectedNote.title ||
        content !== selectedNote.content);

  return (
    <div className="workspace-notes">
      <aside className="notes-sidebar">
        <div className="notes-sidebar-header">
          <div>
            <h2>My Notes</h2>
            <p>{notes.length} saved notes</p>
          </div>

          <button
            className="notes-create-button"
            onClick={handleCreate}
            title="Create note"
          >
            <Plus size={19} />
          </button>
        </div>

        <div className="notes-search">
          <Search size={16} />
          <input
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="notes-list">
          {loading ? (
            <div className="notes-empty">
              <Loader2 className="spin" size={22} />
              <p>Loading notes...</p>
            </div>
          ) : filteredNotes.length === 0 ? (
            <div className="notes-empty">
              <StickyNote size={28} />
              <p>{search ? "No matching notes" : "No notes yet"}</p>
              <span>Create a note to get started.</span>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <button
                key={note.id}
                className={`note-list-item ${
                  selectedNote?.id === note.id ? "active" : ""
                }`}
                onClick={() => selectNote(note)}
              >
                <div className="note-list-icon">
                  <FileText size={17} />
                </div>

                <div className="note-list-info">
                  <strong>{note.title}</strong>
                  <span>{formatDate(note.updatedAt)}</span>
                  <p>{getNotePreview(note.content).slice(0, 90)}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </aside>

      <main className="notes-editor">
        {creating || selectedNote ? (
          <>
            <div className="notes-editor-header">
              <div className="notes-editor-status">
                <Clock size={15} />
                <span>
                  {creating
                    ? "New note"
                    : `Last edited ${formatDate(selectedNote!.updatedAt)}`}
                </span>
              </div>

              <div className="notes-editor-actions">
                {!creating && (
                  <button
                    className="notes-delete-button"
                    onClick={handleDelete}
                    title="Delete note"
                  >
                    <Trash2 size={17} />
                  </button>
                )}

                <button
                  className="notes-save-button"
                  onClick={handleSave}
                  disabled={saving || !hasUnsavedChanges}
                >
                  {saving ? (
                    <Loader2 size={16} className="spin" />
                  ) : (
                    <Save size={16} />
                  )}
                  {saving ? "Saving..." : "Save note"}
                </button>
              </div>
            </div>

            <div className="notes-editor-content">
              <input
                className="note-title-input"
                placeholder="Untitled note"
                value={title}
                maxLength={200}
                onChange={(e) => setTitle(e.target.value)}
              />

              <RichTextEditor
                value={content}
                onChange={setContent}
              />

              <div className="notes-editor-footer">
                <span>{content.length} characters</span>
                <span>Saved in this workspace</span>
              </div>
            </div>
          </>
        ) : (
          <div className="notes-welcome">
            <div className="notes-welcome-icon">
              <StickyNote size={34} />
            </div>

            <h2>Your study notes</h2>
            <p>
              Keep important concepts, explanations and ideas
              organized in one place.
            </p>

            <button
              className="notes-save-button"
              onClick={handleCreate}
            >
              <Plus size={17} />
              Create your first note
            </button>
          </div>
        )}

        {error && <div className="notes-error">{error}</div>}

      </main>
      {showDeleteModal && selectedNote && (
        <div
          className="note-modal-overlay"
          onClick={() => {
            if (!deleting) setShowDeleteModal(false);
          }}
        >
          <div
            className="note-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-note-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="delete-modal-icon">
              <Trash2 size={23} />
            </div>

            <div className="note-modal-header">
              <div>
                <span className="note-modal-eyebrow">
                  STUDYMATE NOTES
                </span>

                <h2 id="delete-note-title">Delete this note?</h2>
              </div>

              <button
                type="button"
                className="note-modal-close"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
              >
                ×
              </button>
            </div>

            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedNote.title}</strong>?
              This action cannot be undone.
            </p>

            <div className="note-modal-actions">
              <button
                type="button"
                className="note-modal-cancel"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="note-modal-delete"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete note"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
