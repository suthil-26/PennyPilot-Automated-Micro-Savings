import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import authService from "../services/authService";
import { loginSuccess } from "../store/slices/authSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getRoleFromToken = (token) => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role || "USER";
    } catch (e) {
      return "USER";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const data = await authService.login({ email, password });
      const responseData = data?.data || data;

      const token =
        typeof responseData === "string"
          ? responseData
          : responseData?.token ||
            responseData?.jwt ||
            responseData?.accessToken ||
            "";

      const role = getRoleFromToken(token);
      const user = { email, role };

      localStorage.setItem("token", token);
      localStorage.setItem("email", email);
      localStorage.setItem("role", role);

      dispatch(
        loginSuccess({
          user,
          token,
          role,
        })
      );

      navigate("/", { replace: true });
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Login failed"
      );
    }
  };

  return (
    <main className="auth-shell auth-shell--login">
      <section className="auth-card auth-card--form">
        <div className="auth-brand">
          <div className="auth-brand-mark">PP</div>
          <span>PennyPilot</span>
        </div>

        <h1 className="auth-title">Login to Your Account</h1>
        <p className="auth-subtitle">
          Login using your savings dashboard credentials.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="e.g. saver@pennypilot.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit" className="auth-primary-btn">
            Login
          </button>

          <p style={{ marginTop: "14px", textAlign: "center" }}>
            New user? <Link to="/register">Register</Link>
          </p>
        </form>
      </section>

      <aside className="auth-card auth-card--side auth-card--login-side">
        <div className="auth-side-inner">
          <h2>New Here?</h2>
          <p>
            Sign up and start managing goals, rules, accounts, and simulations.
          </p>

          <Link to="/register" className="auth-secondary-btn">
            Sign Up
          </Link>
        </div>
      </aside>
    </main>
  );
}

export default Login;