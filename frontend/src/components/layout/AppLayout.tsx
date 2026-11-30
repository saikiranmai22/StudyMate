import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout() {

  const [collapsed, setCollapsed] = useState(false);

  const location = useLocation();

  const pageTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/workspaces": "My Workspaces",
    "/notes": "My Notes",
    "/settings": "Settings",
  };

  const path = location.pathname;

  const title = path.includes("/notes")
    ? "Workspace Notes"
    : path.includes("/conversations/")
      ? "AI Conversation"
      : pageTitles[path] ?? "StudyMate";

  function toggleSidebar() {
    setCollapsed((previous) => !previous);
  }

  return (
    <div className="app-layout">

      <Sidebar
        collapsed={collapsed}
        onToggle={toggleSidebar}
      />

      <div className={`main-area ${collapsed ? "expanded" : ""}`}>

        <Header title={title} />

        <main className="page-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}