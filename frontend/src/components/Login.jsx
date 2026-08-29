import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";
import { loginSuccess } from "../store/slices/authSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await authService.login(
        email,
        password
      );

      const data = response.data || {};

      const token =
        data.token ||
        data.jwt ||
        data.accessToken ||
        "";

      const user = data.user || {
        id: data.id,
        email: data.email || email,
        role: data.role
      };

      const role =
        data.role ||
        user.role ||
        "";

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      dispatch(
        loginSuccess({
          user,
          token,
          role
        })
      );

      navigate("/");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Invalid email or password");
      } else if (err.response?.status === 500) {
        setError("Internal Server Error");
      } else {
        setError(
          err.response?.data?.message ||
          "Login failed"
        );
      }
    }
  };

  return (
    <main>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email">
            Email
          </label>

          <input
            id="login-email"
            name="email"
            type="email"
            placeholder="e.g. saver@pennypilot.com"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="login-password">
            Password
          </label>

          <input
            id="login-password"
            name="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            required
          />
        </div>

        {error && (
          <div role="alert">
            {error}
          </div>
        )}

        <button type="submit">
          Login
        </button>
      </form>
    </main>
  );
}

export default Login;