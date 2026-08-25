import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";

function Navbar({ role }) {
  const dispatch = useDispatch();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    dispatch(logout());
  };

  return (
    <nav>
      <span>PennyPilot</span>
      {role === "ADMIN" && <span>Admin Panel</span>}
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;