import { createContext, useContext, useState } from "react";
import { identifyUser, trackEvent } from "../utils/px.js";

const AuthContext = createContext(null);
const KEY = "tidewater-user";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(load);

  // Demo auth: any valid-looking email + password works.
  const login = (email, password) => {
    const clean = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(clean)) return "Enter a valid email address, like name@example.com.";
    if (password.length < 4) return "Password must be at least 4 characters.";
    const first = clean.split("@")[0].split(/[._-]/)[0];
    const profile = {
      email: clean,
      firstName: first.charAt(0).toUpperCase() + first.slice(1),
      lastName: "Demo",
      phone: "",
      plan: "Standard",
      signUpDate: Date.now(),
      notifications: { alerts: true, statements: true, offers: false },
    };
    localStorage.setItem(KEY, JSON.stringify(profile));
    setUser(profile);
    identifyUser(profile); // PX: anonymous visitor becomes a known user
    trackEvent("login_success", { method: "email" });
    return null;
  };

  const updateProfile = (changes) => {
    const next = { ...user, ...changes };
    localStorage.setItem(KEY, JSON.stringify(next));
    setUser(next);
    identifyUser(next);
  };

  const logout = () => {
    trackEvent("logout");
    localStorage.removeItem(KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
