import { createContext, useContext, useMemo, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("ccr_user") || "null"));
  async function login(email, password) { const { data } = await api.post("/auth/login", { email, password }); localStorage.setItem("ccr_token", data.token); localStorage.setItem("ccr_user", JSON.stringify(data.user)); setUser(data.user); }
  function logout() { localStorage.removeItem("ccr_token"); localStorage.removeItem("ccr_user"); setUser(null); }
  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
