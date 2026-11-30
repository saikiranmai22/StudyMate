
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import type { AuthResponse } from "../types/auth";
import type { UserProfile } from "../types/user";
import { getCurrentUser } from "../services/userService";

export type Theme = "dark" | "light";

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  isLoading: boolean;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  login: (data: AuthResponse) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem("accessToken"))
  );

  const [isLoading, setIsLoading] = useState(
    () => Boolean(localStorage.getItem("accessToken"))
  );

  const [theme, setThemeState] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  // Apply theme across the entire application.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  function setTheme(newTheme: Theme) {
    setThemeState(newTheme);
  }

  // Load the profile when the application starts or refreshes.
  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const profile = await getCurrentUser();
        setUser(profile);
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem("accessToken");
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    }

    loadUser();
  }, []);

  async function login(data: AuthResponse) {
    localStorage.setItem("accessToken", data.accessToken);
    setIsAuthenticated(true);
    setIsLoading(true);

    try {
      const profile = await getCurrentUser();
      setUser(profile);
    } catch (error) {
      localStorage.removeItem("accessToken");
      setIsAuthenticated(false);
      setUser(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("accessToken");
    setUser(null);
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        isLoading,
        theme,
        setTheme,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
