import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  FileText,
  MessageSquareText,
  BrainCircuit,
  Sparkles,
  NotebookPen,
  Upload,
} from "lucide-react";

import StudyMateLogo from "../components/brand/StudyMateLogo";

const features = [
  {
    icon: Upload,
    title: "Upload your materials",
    description:
      "Upload your PDFs and organize your learning resources into workspaces.",
  },
  {
    icon: MessageSquareText,
    title: "Chat with your documents",
    description:
      "Ask questions and get AI-generated answers grounded in your study materials.",
  },
  {
    icon: BrainCircuit,
    title: "Understand difficult topics",
    description:
      "Explore concepts, clarify doubts and make learning more interactive.",
  },
  {
    icon: NotebookPen,
    title: "Save important insights",
    description:
      "Save useful AI responses as notes and revisit them whenever you need.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create a workspace",
    description: "Organize your subjects and study materials.",
  },
  {
    number: "02",
    title: "Upload your PDFs",
    description: "Add the documents you want to learn from.",
  },
  {
    number: "03",
    title: "Ask and learn",
    description: "Chat with your documents and save useful answers.",
  },
];

export default function Home() {
  return (
    <main className="home-page">

      {/* Navigation */}

      <nav className="home-navbar">

        <Link to="/" className="home-brand">
          <StudyMateLogo />
        </Link>

        <div className="home-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </div>

        <div className="home-nav-actions">
          <Link to="/login" className="home-login">
            Login
          </Link>

          <Link to="/register" className="btn btn-primary">
            Get Started
            <ArrowRight size={16} />
          </Link>
        </div>

      </nav>

      {/* Hero section */}

      <section className="home-hero">

        <div className="hero-badge">
          <Sparkles size={15} />
          AI-powered learning workspace
        </div>

        <h1>
          Your learning journey,
          <span> made smarter.</span>
        </h1>

        <p className="hero-description">
          Turn your study materials into an interactive learning
          experience. Upload PDFs, ask questions, understand concepts
          and keep your important notes in one place.
        </p>

        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary hero-button">
            Start learning for free
            <ArrowRight size={18} />
          </Link>

          <a href="#features" className="hero-secondary-button">
            Explore features
          </a>
        </div>

        <div className="hero-visual">

          <div className="hero-visual-glow" />

          <div className="preview-window">

            <div className="preview-header">
              <div className="preview-dots">
                <span />
                <span />
                <span />
              </div>

              <span>StudyMate Workspace</span>

              <Sparkles size={17} />
            </div>

            <div className="preview-content">

              <div className="preview-sidebar">
                <div className="preview-sidebar-item active">
                  <BookOpen size={16} />
                  <span>My Workspace</span>
                </div>

                <div className="preview-sidebar-item">
                  <FileText size={16} />
                  <span>Documents</span>
                </div>

                <div className="preview-sidebar-item">
                  <NotebookPen size={16} />
                  <span>My Notes</span>
                </div>
              </div>

              <div className="preview-main">

                <span className="preview-label">
                  AI STUDY ASSISTANT
                </span>

                <h3>Let's understand RAG</h3>

                <div className="preview-question">
                  What is Retrieval-Augmented Generation?
                </div>

                <div className="preview-answer">
                  <Sparkles size={17} />

                  <p>
                    RAG combines information retrieval with
                    generative AI. It retrieves relevant information
                    from your documents and uses it to generate
                    context-aware answers.
                  </p>
                </div>

                <div className="preview-source">
                  <FileText size={14} />
                  Source: RAG Fundamentals · Page 2
                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="hero-caption">
          One workspace for your study materials and AI conversations.
        </div>

      </section>

      {/* Features */}

      <section className="home-features" id="features">

        <div className="section-heading">
          <span className="section-eyebrow">WHAT YOU CAN DO</span>

          <h2>
            Everything you need to
            <span> study smarter.</span>
          </h2>

          <p>
            Bring your learning materials, AI assistance and notes
            together in one organized workspace.
          </p>
        </div>

        <div className="feature-grid">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.title}>

                <div className="feature-icon">
                  <Icon size={23} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

              </article>
            );
          })}

        </div>

      </section>

      {/* How it works */}

      <section className="home-how" id="how-it-works">

        <div className="section-heading">
          <span className="section-eyebrow">GETTING STARTED</span>

          <h2>Three steps to better learning.</h2>

          <p>
            Start with your documents and let StudyMate help you
            explore them.
          </p>
        </div>

        <div className="steps-grid">

          {steps.map((step) => (
            <article className="step-card" key={step.number}>

              <span className="step-number">{step.number}</span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </article>
          ))}

        </div>

      </section>

      {/* Final CTA */}

      <section className="home-cta">

        <div className="cta-icon">
          <Sparkles size={25} />
        </div>

        <h2>Ready to make learning easier?</h2>

        <p>
          Bring your study materials together and start learning
          with StudyMate.
        </p>

        <Link to="/register" className="btn btn-primary hero-button">
          Create your free account
          <ArrowRight size={18} />
        </Link>

      </section>

      {/* Footer */}

      <footer className="home-footer">

        <StudyMateLogo />

        <p>
          Study smarter. Learn better.
        </p>

        <span>© 2026 StudyMate</span>

      </footer>

    </main>
  );
}