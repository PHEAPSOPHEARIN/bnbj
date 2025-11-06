"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import api from "@/api/axiosClient";

type User = {
  id: number;
  name: string;
  email: string;
  role?: string;
};

type AuthContextType = {
  authenticated: boolean;
  loading: boolean;
  user: User | null;
  login: (token: string, user?: User) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  // In the app/ router our auth pages live under /auth (e.g. /auth/login).
  // Treat both legacy and App Router paths as auth pages so the provider
  // doesn't redirect users away while they're on the login/register screens.
  const authPaths = ["/login", "/register", "/auth/login", "/auth/register"];
  const isAuthPage = authPaths.includes(pathname || "");

  useEffect(() => {
    // If we're on an auth page (login/register) don't redirect or block rendering.
    if (isAuthPage) {
      setLoading(false);
      return;
    }

    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;

    // If there's no token, go to the login page but allow the UI to render.
    if (!token) {
      setLoading(false);
      router.push("/login");
      return;
    }

    api
      .get("/auth/profile")
      .then((res) => {
        setUser(res.data);
        setAuthenticated(true);
      })
      .catch(() => {
        localStorage.removeItem("token");
        router.push("/login");
      })
      .finally(() => setLoading(false));
  }, [pathname, isAuthPage, router]);

  const login = (token: string, maybeUser?: User) => {
    localStorage.setItem("token", token);
    if (maybeUser) setUser(maybeUser);
    setAuthenticated(true);
    router.push("/");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setAuthenticated(false);
    router.push("/login");
  };

  return (
    <AuthContext.Provider
      value={{ authenticated, loading, user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
