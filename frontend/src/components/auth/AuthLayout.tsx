import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import StudyMateLogo from "../brand/StudyMateLogo";

interface AuthLayoutProps {
  children: ReactNode;
  subtitle: string;
}

export default function AuthLayout({
  children,
  subtitle,
}: AuthLayoutProps) {
  return (
    <main className="auth-page">

      <section className="auth-brand-panel">
        <StudyMateLogo />

        <div className="auth-brand-content">
          <div className="auth-icon">
            <Sparkles size={24} />
          </div>

          <h1>
            Your learning journey,
            <span> made smarter.</span>
          </h1>

          <p>
            Organize your study materials, ask questions
            about your documents, and learn with AI.
          </p>
        </div>

        <p className="auth-footer">
          Study smarter. Learn better.
        </p>
      </section>

      <section className="auth-form-panel">
        <div className="auth-card">

          <StudyMateLogo />

          <div className="auth-heading">
            <h2>{subtitle}</h2>
            <p>
              Welcome to your AI-powered study workspace.
            </p>
          </div>

          {children}

        </div>
      </section>

    </main>
  );
}