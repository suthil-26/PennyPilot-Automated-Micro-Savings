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
    <main className="auth-shell auth-shell--login" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "100vh", backgroundColor: "#ffffff", fontFamily: "Inter, sans-serif" }}>
      {/* Left Column: Form Section */}
      <section className="auth-card auth-card--form" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "3rem", boxSizing: "border-box" }}>
        <div style={{ width: "100%", maxWidth: "420px" }}>
          
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ backgroundColor: "#2563eb", color: "#fff", fontWeight: "bold", padding: "10px 14px", borderRadius: "10px", fontSize: "1.2rem", boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)" }}>PP</div>
              <span style={{ fontSize: "1.85rem", fontWeight: "700", color: "#0f172a", letterSpacing: "-0.025em" }}>PennyPilot</span>
            </div>
          </div>

          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h1 style={{ fontSize: "1.75rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.35rem 0" }}>Login to Your Account</h1>
            <p className="auth-subtitle" style={{ margin: 0, color: "#64748b" }}>
              Login using your savings dashboard credentials.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="login-email" style={{ marginBottom: "0.35rem", fontWeight: "700", color: "#334155", fontSize: "0.85rem" }}>Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="e.g. saver@pennypilot.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              style={{ width: "100%", padding: "0.85rem 1rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", fontSize: "0.95rem", outline: "none", marginBottom: "1.25rem", boxSizing: "border-box" }}
            />

            <label htmlFor="login-password" style={{ marginBottom: "0.35rem", fontWeight: "700", color: "#334155", fontSize: "0.85rem" }}>Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              style={{ width: "100%", padding: "0.85rem 1rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", fontSize: "0.95rem", outline: "none", marginBottom: "1.5rem", boxSizing: "border-box" }}
            />

            <button type="submit" className="auth-primary-btn" style={{ width: "100%", padding: "0.9rem", borderRadius: "0.75rem", background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", color: "#fff", fontWeight: "700", fontSize: "1rem", border: "none", cursor: "pointer", boxShadow: "0 10px 20px rgba(37, 99, 235, 0.25)" }}>
              Login →
            </button>

            <p style={{ marginTop: "1.5rem", textAlign: "center", color: "#64748b", fontSize: "0.9rem" }}>
              New user? <Link to="/register" style={{ color: "#2563eb", fontWeight: "700", textDecoration: "none" }}>Register</Link>
            </p>
          </form>
        </div>
      </section>

      {/* Right Column: Vibrant Professional Blue Brand Side */}
      <aside 
        className="auth-card auth-card--side auth-card--login-side"
        style={{
          background: "linear-gradient(135deg, #1d4ed8 0%, #1e40af 50%, #1e3a8a 100%)",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "4rem",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        <div className="auth-side-inner" style={{ textAlign: "center", maxWidth: "420px", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "3rem", fontWeight: "900", lineHeight: "1.1", margin: "0 0 1.25rem 0", letterSpacing: "-0.03em", color: "#ffffff" }}>
            Small Steps.<br />Big Dreams.
          </h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(255, 255, 255, 0.85)", lineHeight: "1.6", margin: "0 0 3rem 0" }}>
            Save smarter, plan better, and achieve a brighter tomorrow with PennyPilot.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "2rem" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 0.5rem auto", fontSize: "1.1rem" }}>🎯</div>
              <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "rgba(255, 255, 255, 0.9)" }}>Set Goals</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 0.5rem auto", fontSize: "1.1rem" }}>📊</div>
              <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "rgba(255, 255, 255, 0.9)" }}>Track Progress</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 0.5rem auto", fontSize: "1.1rem" }}>🛡️</div>
              <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "rgba(255, 255, 255, 0.9)" }}>Build Security</span>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}

export default Login;