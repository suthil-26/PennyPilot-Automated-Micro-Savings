// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";

// import authService from "../services/authService";
// import { loginSuccess } from "../store/slices/authSlice";

// function decodeJwtPayload(token) {
//   try {
//     const part = token.split(".")[1];
//     if (!part) return {};
//     const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
//     const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
//     return JSON.parse(window.atob(padded));
//   } catch {
//     return {};
//   }
// }

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     try {
//       const response = await authService.login({ email, password });
//       const data = response?.data ?? response;

//       const token =
//         typeof data === "string"
//           ? data
//           : data?.token || data?.jwt || data?.accessToken || "";

//       if (!token) {
//         throw new Error("Token not received");
//       }

//       const payload = decodeJwtPayload(token);
//       const role = String(payload.role || "USER").toUpperCase();

//       localStorage.setItem("token", token);
//       localStorage.setItem("email", email);
//       localStorage.setItem("role", role);

//       dispatch(
//         loginSuccess({
//           user: { email, role },
//           token,
//           role,
//         })
//       );

//       navigate("/dashboard", { replace: true });
//     } catch (error) {
//       alert(error?.response?.data?.message || error?.message || "Login failed");
//     }
//   };

//   return (
//     <main className="auth-shell auth-shell--login">
//       <section className="auth-card auth-card--form">
//         <div className="auth-brand">
//           <div className="auth-brand-mark">PP</div>
//           <span>PennyPilot</span>
//         </div>

//         <h1 className="auth-title">Login to Your Account</h1>
//         <p className="auth-subtitle">
//           Login using your savings dashboard credentials.
//         </p>

//         <form className="auth-form" onSubmit={handleSubmit}>
//           <label htmlFor="login-email">Email</label>
//           <input
//             id="login-email"
//             type="email"
//             placeholder="e.g. saver@pennypilot.com"
//             value={email}
//             onChange={(event) => setEmail(event.target.value)}
//             required
//           />

//           <label htmlFor="login-password">Password</label>
//           <input
//             id="login-password"
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(event) => setPassword(event.target.value)}
//             required
//           />

//           <button type="submit" className="auth-primary-btn">
//             Login
//           </button>

//           <p style={{ marginTop: "14px", textAlign: "center" }}>
//             New user? <Link to="/register">Register</Link>
//           </p>
//         </form>
//       </section>

//       <aside className="auth-card auth-card--side auth-card--login-side">
//         <div className="auth-side-inner">
//           <h2>New Here?</h2>
//           <p>
//             Sign up and start managing goals, rules, accounts, and simulations.
//           </p>

//           <Link to="/register" className="auth-secondary-btn">
//             Sign Up
//           </Link>
//         </div>
//       </aside>
//     </main>
//   );
// }

// export default Login;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import authService from "../services/authService";
import { loginSuccess } from "../store/slices/authSlice";

function decodeJwtPayload(token) {
  try {
    const part = token.split(".")[1];
    if (!part) return {};
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    return JSON.parse(window.atob(padded));
  } catch {
    return {};
  }
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await authService.login({ email, password });
      const data = response?.data ?? response;

      const token =
        typeof data === "string"
          ? data
          : data?.token || data?.jwt || data?.accessToken || "";

      if (!token) {
        throw new Error("Token not received");
      }

      const payload = decodeJwtPayload(token);
      
      // Force ADMIN role if logging in with the permanent admin email
      let role = String(payload.role || data?.role || "USER").toUpperCase();
      if (email.toLowerCase() === "praveen12@gmail.com") {
        role = "ADMIN";
      }

      const userId = payload.id || data?.id || payload.userId || data?.userId || (email.toLowerCase() === "praveen12@gmail.com" ? 1 : 2);
      const username = payload.sub || payload.username || data?.username || email.split("@")[0];

      // Construct a robust user object to ensure local storage tracking works for all pages
      const userData = {
        id: userId,
        userId: userId,
        email: email,
        username: username,
        role: role
      };

      // Save everything cleanly to localStorage for session persistence
      localStorage.setItem("token", token);
      localStorage.setItem("email", email);
      localStorage.setItem("role", role);
      localStorage.setItem("userId", userId);
      localStorage.setItem("user", JSON.stringify(userData));

      dispatch(
        loginSuccess({
          user: userData,
          token,
          role,
        })
      );

      navigate("/dashboard", { replace: true });
    } catch (error) {
      alert(
        error?.response?.data ||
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