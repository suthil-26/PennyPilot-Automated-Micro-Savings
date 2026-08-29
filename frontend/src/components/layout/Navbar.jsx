import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { logout } from "../../store/slices/authSlice";
import authService from "../../services/authService";

function Navbar({ isAdmin = false, role }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const storedRole =
    role || localStorage.getItem("role");

  const adminUser =
    isAdmin ||
    String(storedRole || "").toUpperCase() ===
      "ADMIN";

  const handleLogout = () => {
    authService.logout();

    dispatch(logout());

    navigate("/login");
  };

  return (
    <nav>
      <Link to="/">
        Dashboard
      </Link>

      <Link to="/goals">
        Saving Goals
      </Link>

      <Link to="/rules">
        Saving Rules
      </Link>

      <Link to="/accounts">
        Bank Accounts
      </Link>

      {adminUser && (
        <Link to="/transfers">
          Add Transfer
        </Link>
      )}

      <Link to="/simulation">
        Simulation
      </Link>

      <button
        type="button"
        onClick={handleLogout}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;