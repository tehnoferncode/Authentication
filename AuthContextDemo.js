import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearAuthUser, getAuthUser, setAuthUser } from "./authDemoStorage";

const AuthDemoContext = createContext(null);

export function AuthDemoProvider({ children }) {
  const [user, setUser] = useState(getAuthUser()); // {name,email,role} | null

  // keep localStorage synced
  useEffect(() => {
    if (user) setAuthUser(user);
    else clearAuthUser();
  }, [user]);

  // ✅ Mock login (static demo users)
  const login = async ({ email, password }) => {
    // demo delay (real feel)
    await new Promise((r) => setTimeout(r, 400));

    const e = (email || "").trim().toLowerCase();
    const p = (password || "").trim();

    // ✅ static demo credentials
    const demoUsers = [
      { email: "admin@demo.com", password: "123456", name: "Demo Admin", role: "Admin" },
      { email: "seller@demo.com", password: "123456", name: "Demo Seller", role: "Seller" },
      { email: "user@demo.com", password: "123456", name: "Demo User", role: "User" },
    ];

    const found = demoUsers.find((u) => u.email === e && u.password === p);
    if (!found) {
      return { ok: false, message: "Invalid email or password (try admin@demo.com / 123456)" };
    }

    setUser({ name: found.name, email: found.email, role: found.role });
    return { ok: true };
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, isAuth: !!user, login, logout }), [user]);

  return <AuthDemoContext.Provider value={value}>{children}</AuthDemoContext.Provider>;
}

export function useAuthDemo() {
  const ctx = useContext(AuthDemoContext);
  if (!ctx) throw new Error("useAuthDemo must be used inside AuthDemoProvider");
  return ctx;
}
