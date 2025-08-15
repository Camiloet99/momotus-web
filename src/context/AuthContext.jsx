import { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext(null);
const KEY = "momotus_auth_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [enrollments, setEnrollments] = useState([]); // curso IDs

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed.user || null);
      setEnrollments(parsed.enrollments || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ user, enrollments }));
  }, [user, enrollments]);

  const login = (email) => setUser({ name: email.split("@")[0], email });
  const register = (name, email) => setUser({ name, email });
  const logout = () => { setUser(null); setEnrollments([]); };
  const enroll = (courseId) => setEnrollments((arr) => Array.from(new Set([...arr, courseId])));

  return (
    <AuthCtx.Provider value={{ user, enrollments, login, register, logout, enroll }}>
      {children}
    </AuthCtx.Provider>
  );
}
export const useAuth = () => useContext(AuthCtx);
