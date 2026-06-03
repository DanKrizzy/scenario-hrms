import { createContext, useEffect, useState } from "react";
import api from "../lib/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const getUser = async () => {
    setLoading(true);
    try {
      const response = await api.get("/api/auth/me");
      setUser(response.data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (data) => {
    setLoading(true);
    try {
      const response = await api.post("/api/auth/login", data);
      setUser(response.data.user);
      return { success: true, message: response.data.message };
    } catch (error) {
      const message =
        error?.response?.data?.message || "Login failed. Please try again.";
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await api.post("/api/auth/logout");
    } catch {
      // still clear local session state
    } finally {
      setUser(null);
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, getUser }}>
      {children}
    </AuthContext.Provider>
  );
};
