import { useNavigate } from "react-router-dom";
import { FiLogOut, FiBell, FiMoon, FiSun } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-title">Welcome back, {user?.name?.split(" ")[0] || "there"} 👋</div>
      <div className="navbar-actions">
        <button className="icon-btn" aria-label="Toggle dark mode" onClick={toggleTheme}>
          {theme === "light" ? <FiMoon /> : <FiSun />}
        </button>
        <button className="icon-btn" aria-label="Notifications"><FiBell /></button>
        <div className="navbar-avatar">{user?.name?.[0]?.toUpperCase() || "U"}</div>
        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut /> Logout
        </button>
      </div>
    </header>
  );
}
