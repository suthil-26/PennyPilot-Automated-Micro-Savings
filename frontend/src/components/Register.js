import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("SAVER");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await register(email, password, role);
      setMessage(response.data);
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="e.g. saver@pennypilot.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role">
        <option value="SAVER">SAVER</option>
        <option value="ADMIN">ADMIN</option>
      </select>
      {message && <div data-testid="register-success">{message}</div>}
      {error && <div data-testid="register-error">{error}</div>}
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;