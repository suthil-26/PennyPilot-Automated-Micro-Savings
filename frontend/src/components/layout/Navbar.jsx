import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";

function Navbar({ role, isAdmin }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const admin =
    isAdmin !== undefined
      ? isAdmin
      : String(role || "").toUpperCase() === "ADMIN";

  const email = localStorage.getItem("email") || "";
  const displayName = email ? email.split("@")[0] : "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    dispatch(logout());
    navigate("/login");
  };

  const handleAddGoal = () => {
    navigate("/goals");
  };

  return (
    <nav
      className="navbar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#0f172a",
        padding: "0.875rem 2rem",
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.15)",
        borderBottom: "1px solid #1e293b",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexWrap: "wrap",
        gap: "1rem",
      }}
    >
      <NavLink
        to="/"
        className="logo"
        style={{
          color: "#ffffff",
          textDecoration: "none",
          fontWeight: "800",
          fontSize: "1.35rem",
          letterSpacing: "-0.03em",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
            color: "#ffffff",
            padding: "0.3rem 0.6rem",
            borderRadius: "0.5rem",
            fontSize: "1rem",
            fontWeight: "800",
            boxShadow: "0 2px 4px rgba(37, 99, 235, 0.3)",
          }}
        >
          PP
        </span>
        PennyPilot
      </NavLink>

      <div
        className="nav-links"
        style={{
          display: "flex",
          gap: "1.5rem",
          alignItems: "center",
        }}
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : "")}
          style={({ isActive }) => ({
            color: isActive ? "#ffffff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: isActive ? "600" : "500",
            fontSize: "0.9375rem",
            padding: "0.4rem 0.75rem",
            borderRadius: "0.5rem",
            backgroundColor: isActive
              ? "rgba(59, 130, 246, 0.15)"
              : "transparent",
            transition: "all 0.2s ease",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/goals"
          className={({ isActive }) => (isActive ? "active" : "")}
          style={({ isActive }) => ({
            color: isActive ? "#ffffff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: isActive ? "600" : "500",
            fontSize: "0.9375rem",
            padding: "0.4rem 0.75rem",
            borderRadius: "0.5rem",
            backgroundColor: isActive
              ? "rgba(59, 130, 246, 0.15)"
              : "transparent",
            transition: "all 0.2s ease",
          })}
        >
          Goals
        </NavLink>

        <NavLink
          to="/rules"
          className={({ isActive }) => (isActive ? "active" : "")}
          style={({ isActive }) => ({
            color: isActive ? "#ffffff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: isActive ? "600" : "500",
            fontSize: "0.9375rem",
            padding: "0.4rem 0.75rem",
            borderRadius: "0.5rem",
            backgroundColor: isActive
              ? "rgba(59, 130, 246, 0.15)"
              : "transparent",
            transition: "all 0.2s ease",
          })}
        >
          Rules
        </NavLink>

        <NavLink
          to="/accounts"
          className={({ isActive }) => (isActive ? "active" : "")}
          style={({ isActive }) => ({
            color: isActive ? "#ffffff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: isActive ? "600" : "500",
            fontSize: "0.9375rem",
            padding: "0.4rem 0.75rem",
            borderRadius: "0.5rem",
            backgroundColor: isActive
              ? "rgba(59, 130, 246, 0.15)"
              : "transparent",
            transition: "all 0.2s ease",
          })}
        >
          Accounts
        </NavLink>

        <NavLink
          to="/simulation"
          className={({ isActive }) => (isActive ? "active" : "")}
          style={({ isActive }) => ({
            color: isActive ? "#ffffff" : "#94a3b8",
            textDecoration: "none",
            fontWeight: isActive ? "600" : "500",
            fontSize: "0.9375rem",
            padding: "0.4rem 0.75rem",
            borderRadius: "0.5rem",
            backgroundColor: isActive
              ? "rgba(59, 130, 246, 0.15)"
              : "transparent",
            transition: "all 0.2s ease",
          })}
        >
          Simulator
        </NavLink>
      </div>

      <div
        className="nav-actions"
        style={{
          display: "flex",
          gap: "0.75rem",
          alignItems: "center",
        }}
      >
        <span
          style={{
            color: "#e2e8f0",
            fontWeight: "600",
            fontSize: "0.95rem",
            paddingRight: "0.5rem",
          }}
        >
          {displayName}
        </span>

        {admin && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAddGoal}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "0.5rem",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "0.875rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 1px 3px rgba(37, 99, 235, 0.3)",
              transition: "background-color 0.2s ease",
            }}
          >
            + Add Saving Goal
          </button>
        )}

        <button
          type="button"
          className="btn btn-danger"
          onClick={handleLogout}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "0.5rem",
            backgroundColor: "#dc2626",
            color: "#ffffff",
            fontWeight: "600",
            fontSize: "0.875rem",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 1px 3px rgba(220, 38, 38, 0.3)",
            transition: "background-color 0.2s ease",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;