
import {
  ArrowRight,
  BookOpen,
  FolderKanban,
  MessageSquareText,
  Sparkles,
  Upload,
  Brain,
  GraduationCap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const firstName = user?.username?.split(" ")[0] ?? "Student";

  return (
    <div className="dashboard">

      {/* Welcome section */}
      <section className="dashboard-hero">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <Sparkles size={15} />
            YOUR PERSONAL AI STUDY SPACE
          </div>

          <h1>
            Welcome back, {firstName}.
            <br />
            <span>Ready to learn something new?</span>
          </h1>

          <p>
            Bring your study materials together, ask questions,
            and make learning a little easier with AI.
          </p>

          <button
            className="hero-button"
            onClick={() => navigate("/workspaces")}
          >
            Explore my workspaces
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="hero-decoration">
          <div className="hero-icon-circle">
            <Brain size={58} strokeWidth={1.4} />
          </div>
          <div className="hero-floating-card">
            <Sparkles size={16} />
            <span>Learn smarter with AI</span>
          </div>
        </div>
      </section>

      {/* Section heading */}
      <div className="dashboard-section-heading">
        <div>
          <span className="section-eyebrow">YOUR LEARNING SPACE</span>
          <p>Everything you need to keep learning, in one place.</p>
        </div>
      </div>

      {/* Main feature cards */}
      <section className="dashboard-feature-grid">

        <button
          className="dashboard-feature-card workspace-feature"

        >
          <div className="feature-icon purple-icon">
            <FolderKanban size={23} />
          </div>

          <span className="feature-label">ORGANIZE</span>
          <h3>My Workspaces</h3>
          <p>
            Create dedicated spaces for your subjects,
            courses, and study materials.
          </p>


        </button>

        <button
          className="dashboard-feature-card documents-feature"

        >
          <div className="feature-icon blue-icon">
            <BookOpen size={23} />
          </div>

          <span className="feature-label">YOUR MATERIALS</span>
          <h3>Study Documents</h3>
          <p>
            Keep your PDFs organized and use them
            as the foundation for your learning.
          </p>

        </button>

        <button
          className="dashboard-feature-card ai-feature"

        >
          <div className="feature-icon orange-icon">
            <MessageSquareText size={23} />
          </div>

          <span className="feature-label">LEARN WITH AI</span>
          <h3>AI Conversations</h3>
          <p>
            Ask questions about your documents
            and explore topics with your AI study assistant.
          </p>


        </button>

      </section>

      {/* Bottom information section */}
      <section className="dashboard-bottom">
        <div className="dashboard-bottom-icon">
          <GraduationCap size={25} />
        </div>

        <div>
          <h3>A better way to study</h3>
          <p>
            Upload your notes, ask questions, and turn
            information into understanding.
          </p>
        </div>

        <button
          className="bottom-action"
          onClick={() => navigate("/workspaces")}
        >
          Get started <ArrowRight size={17} />
        </button>
      </section>

    </div>
  );
}
