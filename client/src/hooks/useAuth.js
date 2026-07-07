import { useState, useEffect } from "react";

// Lightweight auth hook backed by localStorage — no context needed for a single admin.
export const useAuth = () => {
  const [token, setToken] = useState(localStorage.getItem("admin_token"));

  useEffect(() => {
    const handleStorage = () => setToken(localStorage.getItem("admin_token"));
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = (newToken) => {
    localStorage.setItem("admin_token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    setToken(null);
  };

  return { token, isAuthenticated: !!token, login, logout };
};
