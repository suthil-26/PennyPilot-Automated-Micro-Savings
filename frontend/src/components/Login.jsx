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
        password
      });

      const responseData = data?.data || data;

      const token =
        responseData?.token ||
        responseData?.jwt ||
        responseData?.accessToken ||
        "";

      const role =
        responseData?.role ||
        responseData?.user?.role ||
        "ADMIN";

      const user =
        responseData?.user || {
          email,
          role
        };

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      dispatch(
        loginSuccess({
          user,
          token,
          role
        })
      );

      navigate("/dashboard");
    } catch (error) {
      alert(
        error?.response?.data?.message ||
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
          onChange={(event) =>
            setEmail(event.target.value)
          }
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
          onChange={(event) =>
            setPassword(event.target.value)
          }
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