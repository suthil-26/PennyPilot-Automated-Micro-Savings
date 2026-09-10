import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";
import { loginSuccess } from "../store/slices/authSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const data = await authService.login({
        email,
        password,
      });

      // Backend returns only JWT string
      const token =
        typeof data === "string"
          ? data
          : data?.token || data?.jwt || data?.accessToken || "";

      const role =
        data?.role ||
        data?.user?.role ||
        "ADMIN";

      const user = {
        email,
        role,
      };

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("email", email);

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
        error?.response?.data ||
        error?.message ||
        "Login failed"
      );
    }
  };

  return (
    <main
      style={{
        minHeight: "75vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem"
      }}
    >
      <div
        className="form-container"
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#ffffff",
          borderRadius: "0.75rem",
          border: "1px solid #e2e8f0",
          padding: "2.5rem 2rem",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02)"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: "800",
              color: "#0f172a",
              letterSpacing: "-0.025em",
              margin: 0
            }}
          >
            Login
          </h1>
          <p
            style={{
              color: "#64748b",
              fontSize: "0.875rem",
              marginTop: "0.35rem"
            }}
          >
            Sign in to manage your automated savings accounts.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            <label
              htmlFor="login-email"
              style={{
                fontSize: "0.8125rem",
                fontWeight: "600",
                color: "#475569"
              }}
            >
              Email
            </label>

            <input
              id="login-email"
              className="form-control"
              type="email"
              placeholder="e.g. saver@pennypilot.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "0.875rem",
                outline: "none",
                backgroundColor: "#ffffff",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            <label
              htmlFor="login-password"
              style={{
                fontSize: "0.8125rem",
                fontWeight: "600",
                color: "#475569"
              }}
            >
              Password
            </label>

            <input
              id="login-password"
              className="form-control"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "0.875rem",
                outline: "none",
                backgroundColor: "#ffffff",
                boxSizing: "border-box"
              }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: "100%",
              padding: "0.75rem 1.5rem",
              borderRadius: "0.5rem",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "0.9375rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 2px 4px rgba(37, 99, 235, 0.25)",
              transition: "background-color 0.15s ease",
              marginTop: "0.5rem"
            }}
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;