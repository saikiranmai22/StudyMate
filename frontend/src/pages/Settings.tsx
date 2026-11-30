
import {
  UserRound,
  Sun,
  Moon,
  LogOut,
  ShieldCheck,
  Monitor,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/settings.css";

export default function Settings() {
  const { user, theme, setTheme, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="settings-page">

      <div className="settings-intro">
        <h1>Settings</h1>
        <p>Manage your profile and customize your StudyMate experience.</p>
      </div>

      {/* Profile */}
      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-heading-icon">
            <UserRound size={20} />
          </div>
          <div>
            <h2>Profile</h2>
            <p>Your personal account information</p>
          </div>
        </div>

        <div className="settings-profile">
          <div className="settings-profile-avatar">
            {user?.username?.charAt(0).toUpperCase() ?? "S"}
          </div>

          <div className="settings-profile-info">
            <h3>{user?.username ?? "Student"}</h3>
            <p>{user?.email ?? "No email available"}</p>
          </div>
        </div>

        <div className="settings-details-grid">
          <div className="settings-detail">
            <span>Username</span>
            <strong>{user?.username ?? "Not available"}</strong>
          </div>

          <div className="settings-detail">
            <span>Email address</span>
            <strong>{user?.email ?? "Not available"}</strong>
          </div>

          <div className="settings-detail">
            <span>Phone number</span>
            <strong>{user?.phone ?? "Not provided"}</strong>
          </div>


        </div>
      </section>

      {/* Appearance */}
      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-heading-icon">
            <Monitor size={20} />
          </div>
          <div>
            <h2>Appearance</h2>
            <p>Choose how StudyMate looks on your device</p>
          </div>
        </div>

        <div className="theme-options">

          <button
            className={`theme-option ${theme === "dark" ? "selected" : ""}`}
            onClick={() => setTheme("dark")}
          >
            <div className="theme-preview dark-preview">
              <div className="preview-sidebar" />
              <div className="preview-content">
                <div />
                <div />
                <div />
              </div>
            </div>

            <div className="theme-option-label">
              <Moon size={17} />
              <span>Dark mode</span>
            </div>

            {theme === "dark" && (
              <span className="theme-selected-label">Selected</span>
            )}
          </button>

          <button
            className={`theme-option ${theme === "light" ? "selected" : ""}`}
            onClick={() => setTheme("light")}
          >
            <div className="theme-preview light-preview">
              <div className="preview-sidebar" />
              <div className="preview-content">
                <div />
                <div />
                <div />
              </div>
            </div>

            <div className="theme-option-label">
              <Sun size={17} />
              <span>Light mode</span>
            </div>

            {theme === "light" && (
              <span className="theme-selected-label">Selected</span>
            )}
          </button>

        </div>
      </section>

      {/* Account */}
      <section className="settings-section">
        <div className="settings-section-heading">
          <div className="settings-heading-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2>Account</h2>
            <p>Manage your StudyMate account</p>
          </div>
        </div>

        <div className="settings-account-row">
          <div>
            <h3>Log out</h3>
            <p>Sign out of your StudyMate account on this device.</p>
          </div>

          <button
            className="settings-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Log out
          </button>
        </div>
      </section>

    </div>
  );
}
