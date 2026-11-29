
import { useEffect, useState } from "react";
import { Plus, X, FolderOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getWorkspaces,
  createWorkspace,
} from "../services/workspaceService";

import type { Workspace } from "../types/workspace";

import "../styles/workspaces.css";

export default function Workspaces() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    async function loadWorkspaces() {
      try {
        setLoading(true);
        setError("");

        const data = await getWorkspaces();
        setWorkspaces(data);
      } catch (err) {
        console.error("Failed to load workspaces:", err);
        setError("Unable to load your workspaces. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadWorkspaces();
  }, []);

  function openModal() {
    setName("");
    setDescription("");
    setFormError("");
    setModalOpen(true);
  }

  function closeModal() {
    if (creating) return;

    setModalOpen(false);
    setFormError("");
  }

  async function handleCreateWorkspace(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      setFormError("Workspace name is required.");
      return;
    }

    if (trimmedName.length > 100) {
      setFormError("Workspace name cannot exceed 100 characters.");
      return;
    }

    if (trimmedDescription.length > 500) {
      setFormError("Description cannot exceed 500 characters.");
      return;
    }

    try {
      setCreating(true);
      setFormError("");

      const newWorkspace = await createWorkspace({
        name: trimmedName,
        description: trimmedDescription,
      });

      setWorkspaces((previous) => [...previous, newWorkspace]);

      setModalOpen(false);
      setName("");
      setDescription("");
    } catch (err) {
      console.error("Failed to create workspace:", err);
      setFormError("Unable to create workspace. Please try again.");
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <div className="page-content">
        <h2>My Workspaces</h2>
        <p className="workspace-status">Loading your workspaces...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-content">
        <h2>My Workspaces</h2>
        <p className="workspace-error">{error}</p>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="workspace-heading">
        <div>
          <h2>My Workspaces</h2>
          <p>Organise your study materials and learning sessions.</p>
        </div>

        <button className="btn btn-primary" onClick={openModal}>
          <Plus size={17} />
          New Workspace
        </button>
      </div>

      <div className="workspace-count">
        {workspaces.length} workspaces
      </div>

      {workspaces.length === 0 ? (
        <div className="workspace-empty">
          <FolderOpen size={36} />
          <h3>No workspaces yet</h3>
          <p>
            Create your first workspace to organise your study materials.
          </p>
          <button className="btn btn-primary" onClick={openModal}>
            <Plus size={17} />
            Create Workspace
          </button>
        </div>
      ) : (
        <div className="workspace-grid">
          {workspaces.map((workspace) => (
            <div
               className="workspace-card"
               key={workspace.id}
               onClick={() => navigate(`/workspaces/${workspace.id}`)}
               role="button"
               tabIndex={0}
               onKeyDown={(event) => {
                 if (event.key === "Enter" || event.key === " ") {
                   event.preventDefault();
                   navigate(`/workspaces/${workspace.id}`);
                 }
               }}
             >
              <div className="workspace-card-icon">
                <FolderOpen size={21} />
              </div>

              <h3>{workspace.name}</h3>

              <p>
                {workspace.description || "No description provided."}
              </p>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div
          className="workspace-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="workspace-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="workspace-modal-header">
              <div>
                <h3>Create workspace</h3>
                <p>Give your new study space a name.</p>
              </div>

              <button
                className="workspace-modal-close"
                onClick={closeModal}
                disabled={creating}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateWorkspace}>
              <div className="workspace-form-group">
                <label htmlFor="workspace-name">
                  Workspace name
                </label>

                <input
                  id="workspace-name"
                  type="text"
                  placeholder="e.g. Java Learning"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={100}
                  required
                />
              </div>

              <div className="workspace-form-group">
                <label htmlFor="workspace-description">
                  Description
                  <span> (Optional)</span>
                </label>

                <textarea
                  id="workspace-description"
                  placeholder="What will you study here?"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={500}
                  rows={4}
                />
              </div>

              {formError && (
                <p className="workspace-error">{formError}</p>
              )}

              <div className="workspace-modal-actions">
                <button
                  type="button"
                  className="btn workspace-cancel-btn"
                  onClick={closeModal}
                  disabled={creating}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={creating}
                >
                  {creating ? "Creating..." : "Create Workspace"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
