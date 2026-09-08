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
import { Link } from "react-router-dom";

function Navbar(){

return(

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">

<div className="container">

<Link className="navbar-brand" to="/">
PennyPilot
</Link>

<div className="collapse navbar-collapse">

<ul className="navbar-nav mx-auto">

<li className="nav-item">
<Link className="nav-link" to="/">Dashboard</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/saving-goals">Saving Goals</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/bank-accounts">Bank Accounts</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/simulation">Simulation</Link>
</li>

</ul>

<button className="btn btn-danger">
Logout
</button>

</div>

</div>

</nav>

)

}

export default Navbar;