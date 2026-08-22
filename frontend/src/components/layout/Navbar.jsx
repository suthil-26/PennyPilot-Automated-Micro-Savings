import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>MyBank</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/bank-account">Bank Account</Link>
      <Link to="/saving-goal">Saving Goal</Link>
      <Link to="/saving-rule">Saving Rule</Link>
      <Link to="/transfer">Transfer</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}

export default Navbar;