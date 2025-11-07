import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/auth";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("bims_user");
    return stored ? (JSON.parse(stored) as User) : null;
  });

  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("bims_token")
  );
  const isAuthenticated = !!token;

  const login = (token: string, u: User) => {
    localStorage.setItem("bims_token", token);
    localStorage.setItem("bims_user", JSON.stringify(u));
    setToken(token);
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem("bims_token");
    localStorage.removeItem("bims_user");
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "bims_token") setToken(e.newValue);
      if (e.key === "bims_user")
        setUser(e.newValue ? (JSON.parse(e.newValue) as User) : null);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
