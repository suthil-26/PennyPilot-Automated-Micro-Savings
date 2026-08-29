import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { loginSuccess } from "../store/slices/authSlice";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

      const data = response.data || {};

      const token =
        data.token ||
        data.jwt ||
        data.accessToken ||
        "";

      const role =
        data.role ||
        data.user?.role ||
        "";

      const user = data.user || {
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

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="e.g. saver@pennypilot.com"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          required
        />

        <input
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
    </div>
  );
}

export default Login;