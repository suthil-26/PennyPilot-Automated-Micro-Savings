import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";

function Navbar({ role, isAdmin }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const admin = isAdmin !== undefined ? isAdmin : String(role || "").toUpperCase() === "ADMIN";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">PennyPilot</Link>
      
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/goals">Saving Goals</Link>
        <Link to="/rules">Saving Rules</Link>
        <Link to="/accounts">Bank Accounts</Link>
        <Link to="/simulation">Simulation</Link>
      </div>

      <div className="nav-links">
        <button type="button" className="btn btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;