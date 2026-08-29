import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";
import { loginSuccess } from "../store/slices/authSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response =
        await authService.login(
          email,
          password
        );

      const data = response.data || {};

      const token =
        data.token ||
        data.jwt ||
        data.accessToken ||
        "";

      const user =
        data.user || {
          id: data.id,
          email: data.email || email,
          role: data.role,
          name: data.name,
          firstName: data.firstName,
          lastName: data.lastName
        };

      const role =
        data.role ||
        user.role ||
        "USER";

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
    } catch (err) {
      if (
        err.response?.status === 401
      ) {
        setError(
          "Invalid email or password"
        );
      } else if (
        err.response?.status === 500
      ) {
        setError(
          "Internal Server Error"
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Login failed"
        );
      }
    }
  };

  return (
    <main data-testid="login">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">
          Email
        </label>

        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter email"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          required
        />

        <label htmlFor="password">
          Password
        </label>

        <input
          id="password"
          type="password"
          name="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) =>
            setPassword(
              event.target.value
            )
          }
          required
        />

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