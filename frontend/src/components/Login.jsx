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
      
//       let role = String(payload.role || data?.role || "USER").toUpperCase();
//       if (email.toLowerCase() === "praveen12@gmail.com") {
//         role = "ADMIN";
//       }

//       const userId = payload.id || data?.id || payload.userId || data?.userId || (email.toLowerCase() === "praveen12@gmail.com" ? 1 : 2);
//       const username = payload.sub || payload.username || data?.username || email.split("@")[0];

//       const userData = {
//         id: userId,
//         userId: userId,
//         email: email,
//         username: username,
//         role: role
//       };

//       localStorage.setItem("token", token);
//       localStorage.setItem("email", email);
//       localStorage.setItem("role", role);
//       localStorage.setItem("userId", userId);
//       localStorage.setItem("user", JSON.stringify(userData));

//       dispatch(
//         loginSuccess({
//           user: userData,
//           token,
//           role,
//         })
//       );

//       navigate("/dashboard", { replace: true });
//     } catch (error) {
//       alert(
//         error?.response?.data ||
//           error?.response?.data?.message ||
//           error?.message ||
//           "Login failed"
//       );
//     }
//   };

//   return (
//     <main className="auth-shell auth-shell--login">
//       <section className="auth-card auth-card--form">
//         <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem", width: "100%" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//             <div style={{ backgroundColor: "#2563eb", color: "#fff", fontWeight: "bold", padding: "10px 14px", borderRadius: "10px", fontSize: "1.2rem", boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)" }}>PP</div>
//             <span style={{ fontSize: "1.85rem", fontWeight: "700", color: "#0f172a", letterSpacing: "-0.025em" }}>PennyPilot</span>
//           </div>
//         </div>

//         <div style={{ textAlign: "center", marginBottom: "2rem" }}>
//           <h1 style={{ fontSize: "1.75rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.35rem 0" }}>Login to Your Account</h1>
//           <p className="auth-subtitle" style={{ margin: 0 }}>
//             Login using your savings dashboard credentials.
//           </p>
//         </div>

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

//       {/* Side Card with professional financial background image and matching overlay */}
//       <aside 
//         className="auth-card auth-card--side auth-card--login-side"
//         style={{
//           backgroundImage: "linear-gradient(rgba(11, 15, 25, 0.88), rgba(30, 41, 59, 0.92)), url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           color: "#ffffff"
//         }}
//       >
//         <div className="auth-side-inner">
//           <h2 style={{ color: "#ffffff" }}>New Here?</h2>
//           <p style={{ color: "#94a3b8" }}>
//             Sign up and start managing goals, rules, accounts, and simulations.
//           </p>

//           <Link 
//             to="/register" 
//             className="auth-secondary-btn"
//             style={{
//               backgroundColor: "#2563eb",
//               color: "#ffffff",
//               border: "none"
//             }}
//           >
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
      
      let role = String(payload.role || data?.role || "USER").toUpperCase();
      if (email.toLowerCase() === "praveen12@gmail.com") {
        role = "ADMIN";
      }

      const userId = payload.id || data?.id || payload.userId || data?.userId || (email.toLowerCase() === "praveen12@gmail.com" ? 1 : 2);
      const username = payload.sub || payload.username || data?.username || email.split("@")[0];

      const userData = {
        id: userId,
        userId: userId,
        email: email,
        username: username,
        role: role
      };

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
    <main 
      className="auth-shell auth-shell--login"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        fontFamily: "Inter, sans-serif",
        margin: 0,
        padding: 0
      }}
    >
      {/* Left Form Section */}
      <section 
        className="auth-card auth-card--form"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "3rem",
          backgroundColor: "#ffffff"
        }}
      >
        <div style={{ width: "100%", maxWidth: "400px" }}>
          {/* Logo Mark & Split Brand Name */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "1.5rem" }}>
            <div style={{ 
              background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", 
              color: "#fff", 
              fontWeight: "900", 
              padding: "14px 18px", 
              borderRadius: "16px", 
              fontSize: "1.4rem", 
              boxShadow: "0 10px 20px rgba(37, 99, 235, 0.3)",
              marginBottom: "1rem"
            }}>
              PP
            </div>
            <h2 style={{ fontSize: "2.25rem", fontWeight: "800", margin: 0, letterSpacing: "-0.03em" }}>
              <span style={{ color: "#111827" }}>Penny</span>
              <span style={{ color: "#2563eb" }}>Pilot</span>
            </h2>
            <p style={{ color: "#6b7280", fontSize: "0.95rem", marginTop: "0.25rem", fontWeight: "500" }}>
              Your Smart Savings Companion
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", margin: "1.5rem 0", color: "#9ca3af", fontSize: "0.85rem" }}>
            <span style={{ borderBottom: "1px solid #e5e7eb", flex: 1, marginRight: "1rem" }}></span>
            Login to your account
            <span style={{ borderBottom: "1px solid #e5e7eb", flex: 1, marginLeft: "1rem" }}></span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label htmlFor="login-email" style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#374151", marginBottom: "0.35rem" }}>Email</label>
              <input
                id="login-email"
                type="email"
                placeholder="suthil"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.75rem 1rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f8fafc",
                  fontSize: "0.95rem",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label htmlFor="login-password" style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#374151", marginBottom: "0.35rem" }}>Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.75rem 1rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f8fafc",
                  fontSize: "0.95rem",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <button 
              type="submit" 
              className="auth-primary-btn"
              style={{
                width: "100%",
                padding: "0.85rem",
                borderRadius: "0.75rem",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontWeight: "600",
                fontSize: "1rem",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(37, 99, 235, 0.35)",
                marginTop: "0.5rem",
                transition: "background-color 0.2s"
              }}
            >
              Login →
            </button>

            <p style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.9rem", color: "#4b5563" }}>
              New user? <Link to="/register" style={{ color: "#2563eb", fontWeight: "600", textDecoration: "none" }}>Register</Link>
            </p>
          </form>
        </div>
      </section>

      {/* Right Vibrant Blue Brand Theme Panel */}
      <aside 
        className="auth-card auth-card--side auth-card--login-side"
        style={{
          background: "linear-gradient(135deg, #1d4ed8 0%, #1e40af 50%, #172554 100%)",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "3rem",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ textAlign: "center", zIndex: 2, maxWidth: "420px" }}>
          <h2 style={{ fontSize: "2.75rem", fontWeight: "800", lineHeight: "1.2", marginBottom: "1rem", color: "#ffffff" }}>
            Small Steps.<br />
            <span style={{ color: "#93c5fd" }}>Big Dreams.</span>
          </h2>
          <p style={{ color: "#cbd5e1", fontSize: "1.05rem", lineHeight: "1.6", marginBottom: "2.5rem" }}>
            Save smarter, plan better, and achieve a brighter tomorrow with PennyPilot.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "2rem" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>🎯</div>
              <span style={{ fontSize: "0.85rem", fontWeight: "500", color: "#e2e8f0" }}>Set Goals</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>📈</div>
              <span style={{ fontSize: "0.85rem", fontWeight: "500", color: "#e2e8f0" }}>Track Progress</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>🛡️</div>
              <span style={{ fontSize: "0.85rem", fontWeight: "500", color: "#e2e8f0" }}>Build Security</span>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}

export default Login;