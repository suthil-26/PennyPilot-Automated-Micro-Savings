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
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
    { name: 'Goals', path: '/goals' },
    { name: 'Rules', path: '/rules' },
    { name: 'Accounts', path: '/accounts' },
    { name: 'Transfers', path: '/transfers' },
    { name: 'Smart Simulator', path: '/simulator' },
  ];

  return (
    <header className="bg-slate-800 text-white px-8 py-3 flex justify-between items-center text-sm shadow-md">
      <div className="flex items-center gap-8">
        <span className="font-bold text-lg tracking-wide">PennyPilot</span>
        <nav className="flex gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-1 rounded transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
      <button className="bg-red-500 hover:bg-red-600 px-4 py-1.5 rounded text-white text-xs font-medium">
        Logout
      </button>
    </header>
  );
};

export default Navbar;