
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/Dashboard";
import Workspaces from "./pages/Workspaces";
import WorkspaceDetails from "./pages/WorkspaceDetails";
import WorkspaceConversations from "./pages/WorkspaceConversations";
import WorkspaceConversationChat from "./pages/WorkspaceConversationChat";
import Notes from "./pages/Notes";
import WorkspaceNotesPage from "./pages/WorkspaceNotesPage";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected application pages */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/workspaces"
                element={<Workspaces />}
              />

              <Route
                path="/workspaces/:workspaceId"
                element={<WorkspaceDetails />}
              />

              <Route
                path="/workspaces/:workspaceId/conversations"
                element={<WorkspaceConversations />}
              />

              <Route
                path="/workspaces/:workspaceId/conversations/:conversationId"
                element={<WorkspaceConversationChat />}
              />

              <Route
                path="/notes"
                element={<Notes />}
              />

              <Route
                path="/workspaces/:workspaceId/notes"
                element={<WorkspaceNotesPage />}
              />

              <Route
                path="/settings"
                element={<Settings />}
              />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
