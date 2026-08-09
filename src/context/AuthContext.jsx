import { createContext, useContext, useState } from "react";
import { getUsers, saveUsers, getCurrentUser, setCurrentUser, clearCurrentUser } from "../utils/storage";

const AuthContext = createContext(null);

// Simple hash simulation (not real bcrypt, but keeps passwords out of plain view in storage)
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return `h_${hash}`;
};

// Seed a default admin account on first load
const ensureAdminSeed = () => {
  const users = getUsers();
  if (!users.find((u) => u.role === "admin")) {
    users.push({
      id: "admin-1",
      name: "Admin",
      email: "admin@placementprep.com",
      password: simpleHash("admin123"),
      role: "admin"
    });
    saveUsers(users);
  }
};
ensureAdminSeed();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser());

  const register = ({ name, email, password }) => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      return { success: false, message: "An account with this email already exists." };
    }
    const newUser = { id: `u_${Date.now()}`, name, email, password: simpleHash(password), role: "student" };
    users.push(newUser);
    saveUsers(users);
    const { password: _pw, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    setUser(safeUser);
    return { success: true };
  };

  const login = ({ email, password }) => {
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === simpleHash(password));
    if (!found) return { success: false, message: "Invalid email or password." };
    const { password: _pw, ...safeUser } = found;
    setCurrentUser(safeUser);
    setUser(safeUser);
    return { success: true, role: found.role };
  };

  const logout = () => {
    clearCurrentUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
