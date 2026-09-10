// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { logout } from "../../store/slices/authSlice";

// function Navbar({ role, isAdmin }) {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const admin =
//     isAdmin !== undefined
//       ? isAdmin
//       : String(role || "").toUpperCase() === "ADMIN";

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("role");
//     dispatch(logout());
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       {/* Brand / Logo */}
//       <Link to="/" className="logo" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.25rem' }}>
//         PennyPilot
//       </Link>

//       {/* Main Navigation Links */}
//       <div className="nav-links">
//         <Link to="/">Dashboard</Link>
//         <Link to="/goals">Saving Goals</Link>
//         <Link to="/rules">Saving Rules</Link>
//         <Link to="/accounts">Bank Accounts</Link>
//         <Link to="/simulation">Simulation</Link>
//       </div>

//       {/* Action Buttons (Right aligned) */}
//       <div className="nav-links">
//         {/* Privileged button for admins */}
//         {admin && (
//           <button type="button" className="btn btn-primary">
//             Add SavingGoal
//           </button>
//         )}

//         <button type="button" className="btn btn-danger" onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import React from "react";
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

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    dispatch(logout());
    navigate("/login");
  };

  const handleAddGoal = () => {
    navigate("/goals");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <NavLink to="/" className="logo">
        PennyPilot
      </NavLink>

      {/* Navigation */}
      <div className="nav-links">

        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>

        <NavLink
          to="/goals"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Goals
        </NavLink>

        <NavLink
          to="/rules"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Rules
        </NavLink>

        <NavLink
          to="/accounts"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Accounts
        </NavLink>

        <NavLink
          to="/simulation"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Simulator
        </NavLink>

      </div>

      {/* Right Side */}
      <div className="nav-actions">

        {admin && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAddGoal}
          >
            + Add Saving Goal
          </button>
        )}

        <button
          type="button"
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;