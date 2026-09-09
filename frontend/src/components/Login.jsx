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
    <main>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>

        <label htmlFor="login-email">
          Email
        </label>

        <input
          id="login-email"
          type="email"
          placeholder="e.g. saver@pennypilot.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="login-password">
          Password
        </label>

        <input
          id="login-password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">
          Login
        </button>

      </form>
    </main>
  );
}

export default Login;