
import { useState } from "react";
import { Bell, Sparkles, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);

  const initials = user?.username
    ? user.username
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "S";

  function handleLogout() {
    logout();
    setProfileOpen(false);
    navigate("/login", { replace: true });
  }

  return (
    <header className="app-header">
      <div>
        <h2>{title}</h2>
        <p>Your AI-powered study workspace</p>
      </div>

      <div className="header-actions">
        <div className="ai-status">
          <Sparkles size={16} />
          <span>AI Workspace</span>
        </div>

        <button
          className="icon-button"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        {/* Profile menu */}
        <div className="profile-menu-wrapper">
          <button
            className="header-avatar"
            title="Account menu"
            aria-label="Open account menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((previous) => !previous)}
          >
            {initials}
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-user">
                <div className="profile-dropdown-avatar">
                  {initials}
                </div>

                <div className="profile-dropdown-details">
                  <strong>{user?.username ?? "Student"}</strong>
                  <span>{user?.email ?? "StudyMate Account"}</span>
                </div>
              </div>

              <div className="profile-dropdown-divider" />

              <button
                className="profile-logout"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                <span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
