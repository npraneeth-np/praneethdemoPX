import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  ["/dashboard", "Overview"],
  ["/accounts", "Accounts"],
  ["/transfer", "Transfer"],
  ["/payments", "Pay bills"],
  ["/cards", "Cards"],
  ["/loans", "Loans"],
  ["/support", "Help"],
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="nav">
      <Link to="/dashboard" className="brand" id="nav-brand">
        <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#58B7D0" />
          <path d="M5 20c4-5 7 5 11 0s7 5 11 0" stroke="#10263B" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
        Tidewater
      </Link>
      <nav className="nav-links" aria-label="Main">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} id={`nav-${label.toLowerCase().replace(/\s/g, "-")}`}
            className={({ isActive }) => (isActive ? "active" : "")}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="nav-user">
        <Link to="/profile" id="nav-profile" className="user-chip">{user.email}</Link>
        <button id="btn-signout" className="btn ghost small"
          onClick={() => { logout(); navigate("/login"); }}>
          Sign out
        </button>
      </div>
    </header>
  );
}
