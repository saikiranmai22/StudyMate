
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, NotebookPen } from "lucide-react";

import WorkspaceNotes from "../pages/WorkspaceNotes";

import "../styles/workspace-notes-page.css";

export default function WorkspaceNotesPage() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();

  const id = Number(workspaceId);

  if (!workspaceId || !Number.isInteger(id) || id <= 0) {
    return (
      <div className="workspace-state error-state">
        Invalid workspace.
        <button className="btn" onClick={() => navigate("/workspaces")}>
          Back to workspaces
        </button>
      </div>
    );
  }

  return (
    <div className="workspace-notes-page">
      <button
        className="workspace-back-button"
        onClick={() => navigate(`/workspaces/${id}`)}
      >
        <ArrowLeft size={17} />
        Back to workspace
      </button>

      <header className="workspace-notes-page-header">
        <div className="workspace-notes-page-icon">
          <NotebookPen size={23} />
        </div>

        <div>
          <span>YOUR STUDY SPACE</span>
          <h1>Workspace Notes</h1>
          <p>
            Organise your thoughts, save important concepts and
            keep your study notes together.
          </p>
        </div>
      </header>

      <div className="workspace-notes-page-content">
        <WorkspaceNotes workspaceId={id} />
      </div>
    </div>
  );
}
