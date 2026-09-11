import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";

function Navbar({ role, isAdmin }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentRole = String(localStorage.getItem("role") || role || "USER").toUpperCase();
  const admin = isAdmin !== undefined ? isAdmin : currentRole === "ADMIN";

  const email = localStorage.getItem("email") || "";
  const displayName = email ? email.split("@")[0] : "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    dispatch(logout());
    navigate("/login", { replace: true });
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        <span>PP</span>
        PennyPilot
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/goals">Goals</NavLink>
        <NavLink to="/rules">Rules</NavLink>
        <NavLink to="/accounts">Accounts</NavLink>
        <NavLink to="/simulation">Simulator</NavLink>
      </div>

      <div className="nav-actions">
        <span>
          {displayName} ({currentRole})
        </span>

        {admin && (
          <button type="button" className="btn btn-primary" onClick={() => navigate("/goals")}>
            + Add Saving Goal
          </button>
        )}

        <button type="button" className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;