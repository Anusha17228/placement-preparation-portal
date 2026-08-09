import { NavLink } from "react-router-dom";
import {
  FiGrid, FiBriefcase, FiBookOpen, FiCode, FiUsers, FiMessageSquare,
  FiClock, FiTrendingUp, FiTarget, FiUser, FiSettings, FiDatabase, FiClipboard,
  FiFileText, FiAward, FiBookmark
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const studentLinks = [
  { to: "/dashboard", label: "Dashboard", icon: <FiGrid /> },
  { to: "/companies", label: "Companies", icon: <FiBriefcase /> },
  { to: "/practice/aptitude", label: "Aptitude", icon: <FiBookOpen /> },
  { to: "/practice/cs", label: "CS Subjects", icon: <FiDatabase /> },
  { to: "/practice/coding", label: "Coding", icon: <FiCode /> },
  { to: "/practice/hr", label: "HR Interview", icon: <FiUsers /> },
  { to: "/practice/gd", label: "Group Discussion", icon: <FiMessageSquare /> },
  { to: "/mock-test", label: "Mock Test", icon: <FiClock /> },
  { to: "/company-test", label: "Company-wise Tests", icon: <FiClipboard /> },
  { to: "/resume-analyzer", label: "Resume Analyzer", icon: <FiFileText /> },
  { to: "/progress", label: "Progress", icon: <FiTrendingUp /> },
  { to: "/recommendations", label: "Recommendations", icon: <FiTarget /> },
  { to: "/leaderboard", label: "Leaderboard", icon: <FiAward /> },
  { to: "/bookmarks", label: "Bookmarks", icon: <FiBookmark /> },
  { to: "/profile", label: "Profile", icon: <FiUser /> }
];

const adminLinks = [
  { to: "/admin/dashboard", label: "Admin Dashboard", icon: <FiGrid /> },
  { to: "/admin/companies", label: "Manage Companies", icon: <FiBriefcase /> },
  { to: "/admin/questions", label: "Manage Questions", icon: <FiClipboard /> },
  { to: "/admin/tests", label: "Manage Mock Tests", icon: <FiClock /> },
  { to: "/admin/students", label: "Manage Students", icon: <FiUsers /> }
];

export default function Sidebar() {
  const { user } = useAuth();
  const links = user?.role === "admin" ? adminLinks : studentLinks;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">PP</span>
        <span className="brand-text">Placement Prep Hub</span>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => "sidebar-link" + (isActive ? " active" : "")}
          >
            <span className="sidebar-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
