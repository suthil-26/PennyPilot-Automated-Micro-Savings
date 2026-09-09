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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Login
      const data = await authService.login({
        email,
        password,
      });

      // Save to Redux
      dispatch(loginSuccess(data));

      alert("Login Successful");

      // Redirect to Home
      navigate("/");
    } catch (error) {
      console.error(error);

      alert(
        error?.response?.data ||
        "Invalid Email or Password"
      );
    }
  };

  return (
    <main className="login-container">
      <h1>Login</h1>

      <form onSubmit={handleSubmit} className="login-form">

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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