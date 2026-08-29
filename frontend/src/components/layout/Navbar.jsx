import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import authService from "../../services/authService";
import { logout } from "../../store/slices/authSlice";

function Navbar({
  isAdmin = false,
  role
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const actualRole =
    role || localStorage.getItem("role");

  const admin =
    isAdmin ||
    String(actualRole || "").toUpperCase() ===
      "ADMIN";

  const handleLogout = () => {
    authService.logout();

    dispatch(logout());

    navigate("/login");
  };

  return (
    <nav data-testid="navbar">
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

      {admin && (
        <Link to="/transfers">
          Add Transfer
        </Link>
      )}

      <Link to="/simulation">
        Smart Simulator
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