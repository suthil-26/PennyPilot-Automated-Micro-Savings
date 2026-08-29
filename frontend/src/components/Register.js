import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";

function Register() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [role, setRole] =
    useState("USER");

  const [message, setMessage] =
    useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await authService.register({
        email,
        password,
        role
      });

      setMessage(
        "Registration successful"
      );

      navigate("/login");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed"
      );
    }
  };

  return (
    <main>
      <h1>Register</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="register-email">
          Email
        </label>

        <input
          id="register-email"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          required
        />

        <label htmlFor="register-password">
          Password
        </label>

        <input
          id="register-password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) =>
            setPassword(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="register-role">
          Role
        </label>

        <select
          id="register-role"
          value={role}
          onChange={(event) =>
            setRole(event.target.value)
          }
        >
          <option value="USER">
            USER
          </option>

          <option value="ADMIN">
            ADMIN
          </option>
        </select>

        <button type="submit">
          Register
        </button>

        {message && (
          <p role="alert">
            {message}
          </p>
        )}
      </form>
    </main>
  );
}

export default Register;