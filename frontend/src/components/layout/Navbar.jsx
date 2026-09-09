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

  return (
    <nav className="navbar">

      <div className="logo">
        PennyPilot
      </div>

      <div className="nav-center">

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/goals">
          Goals
        </NavLink>

        <NavLink to="/rules">
          Rules
        </NavLink>

        <NavLink to="/accounts">
          Accounts
        </NavLink>

        <NavLink to="/simulation">
          Simulator
        </NavLink>

      </div>

      <div className="nav-right">

        {admin && (
          <button className="add-btn">
            + Add Saving Goal
          </button>
        )}

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;