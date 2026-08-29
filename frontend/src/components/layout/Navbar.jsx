import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";

function Navbar({ role }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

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

      {role === "ADMIN" && (
        <Link to="/transfers">
          Transfers
        </Link>
      )}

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