import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { loginSuccess } from "../store/slices/authSlice";

function getRoleFromToken(token) {
  try {
    const parts = token.split(".");

    if (parts.length !== 3) {
      return "";
    }

    const payload = JSON.parse(
      atob(parts[1])
    );

    const role =
      payload.role ||
      payload.authorities?.[0] ||
      payload.roles?.[0] ||
      "";

    return String(role).replace(
      /^ROLE_/,
      ""
    );
  } catch (error) {
    return "";
  }
}

function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        "/api/auth/login",
        {
          email,
          password
        }
      );

      const data = response?.data ?? response;

      let token = "";
      let role = "";
      let user = null;

      if (typeof data === "string") {
        token = data;
        role = getRoleFromToken(data);
        user = {
          email,
          role
        };
      } else {
        token =
          data?.token ||
          data?.jwt ||
          data?.accessToken ||
          "";

        role =
          data?.role ||
          data?.user?.role ||
          "";

        user =
          data?.user ||
          {
            email,
            role
          };
      }

      localStorage.setItem(
        "token",
        token
      );

      localStorage.setItem(
        "role",
        role
      );

      dispatch(
        loginSuccess({
          user,
          token,
          role
        })
      );

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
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