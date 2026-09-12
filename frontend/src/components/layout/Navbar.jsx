import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import "./Navbar.css";
function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth) || {};
  const storedRole = localStorage.getItem("role") || "";
  const storedEmail = localStorage.getItem("email") || "";

  const currentRole = String(auth.role || storedRole || "USER").toUpperCase();
  const admin = currentRole === "ADMIN";

  const email = auth.user?.email || storedEmail;
  const displayName = email ? email.split("@")[0] : "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleAddGoal = () => {
    navigate("/goals");
  };

  const navStyle = ({ isActive }) => ({
    color: isActive ? "#ffffff" : "#94a3b8",
    textDecoration: "none",
    fontWeight: isActive ? "600" : "500",
    fontSize: "0.9375rem",
    padding: "0.4rem 0.75rem",
    borderRadius: "0.5rem",
    backgroundColor: isActive ? "rgba(59, 130, 246, 0.15)" : "transparent",
    transition: "all 0.2s ease",
  });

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
        to="/dashboard"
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
        <NavLink to="/dashboard" end className={({ isActive }) => (isActive ? "active" : "")} style={navStyle}>
          Home
        </NavLink>
        <NavLink to="/goals" className={({ isActive }) => (isActive ? "active" : "")} style={navStyle}>
          Goals
        </NavLink>
        <NavLink to="/rules" className={({ isActive }) => (isActive ? "active" : "")} style={navStyle}>
          Rules
        </NavLink>
        <NavLink to="/accounts" className={({ isActive }) => (isActive ? "active" : "")} style={navStyle}>
          Accounts
        </NavLink>
        {/* Added Transfers link to align with SRS transfer history module specs */}
        <NavLink to="/transfers" className={({ isActive }) => (isActive ? "active" : "")} style={navStyle}>
          Transfers
        </NavLink>
        <NavLink to="/simulation" className={({ isActive }) => (isActive ? "active" : "")} style={navStyle}>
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
            padding: "0.35rem 0.65rem",
            borderRadius: "999px",
            backgroundColor: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {displayName} ({currentRole})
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