import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function PageShell({ active = "Home", role = "USER", user = "User", children }) {
  const navigate = useNavigate();
  const isAdmin = String(role || "").toUpperCase() === "ADMIN";

  return (
    <div className="pp-shell">
      <aside className="pp-sidebar">
        <div>
          <div className="pp-brand">
            <div className="pp-brand-mark">PP</div>
            <span>PennyPilot</span>
          </div>

          <nav className="pp-sidebar-nav">
            <NavLink to="/" className={({ isActive }) => `pp-side-link ${isActive ? "active" : ""}`}>
              Home
            </NavLink>
            <NavLink to="/goals" className={({ isActive }) => `pp-side-link ${isActive ? "active" : ""}`}>
              Goals
            </NavLink>
            <NavLink to="/rules" className={({ isActive }) => `pp-side-link ${isActive ? "active" : ""}`}>
              Rules
            </NavLink>
            <NavLink to="/accounts" className={({ isActive }) => `pp-side-link ${isActive ? "active" : ""}`}>
              Accounts
            </NavLink>
            <NavLink to="/simulation" className={({ isActive }) => `pp-side-link ${isActive ? "active" : ""}`}>
              Simulator
            </NavLink>
          </nav>
        </div>

        <div className="pp-sidebar-footer">
          <div className="pp-leaf">🌱</div>
          <strong>Save Today</strong>
          <span>Secure Tomorrow</span>
          <small>v1.0.0</small>
        </div>
      </aside>

      <section className="pp-main">
        <header className="pp-topbar">
          <div className="pp-topbar-left">
            <div className="pp-topbar-logo">PP</div>
            <div className="pp-topbar-title">PennyPilot</div>
          </div>

          <div className="pp-topbar-right">
            <div className="pp-notify">🔔</div>
            <div className="pp-avatar">P</div>
            <div className="pp-user-chip">
              {user} ({role || "USER"})
            </div>
            {isAdmin ? null : null}
            <button className="pp-logout-mini" type="button" onClick={() => navigate("/login")}>
              ▼
            </button>
          </div>
        </header>

        <main className="pp-content">{children}</main>
      </section>
    </div>
  );
}