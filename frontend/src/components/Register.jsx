// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import authService from "../services/authService";

// function Register() {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (password !== confirmPassword) {
//       setMessage("Passwords do not match!");
//       return;
//     }

//     try {
//       const response = await authService.register({
//         username,
//         email,
//         password,
//       });

//       const resData = response?.data ?? response;
//       if (resData && typeof resData === "object" && resData.id) {
//         localStorage.setItem("userId", resData.id);
//         localStorage.setItem("user", JSON.stringify(resData));
//         localStorage.setItem("email", resData.email || email);
//         localStorage.setItem("role", resData.role || "USER");
//       }

//       setMessage("Registration successful");
//       navigate("/login", { replace: true });
//     } catch (error) {
//       setMessage(
//         error?.response?.data ||
//           error?.response?.data?.message ||
//           error?.message ||
//           "Registration failed"
//       );
//     }
//   };

//   return (
//     <main className="auth-shell auth-shell--register">
//       <section className="auth-card auth-card--form">
//         <div
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "center",
//             justifyContent: "center",
//             marginBottom: "1.25rem",
//             width: "100%",
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//             <div
//               style={{
//                 backgroundColor: "#2563eb",
//                 color: "#fff",
//                 fontWeight: "bold",
//                 padding: "10px 14px",
//                 borderRadius: "10px",
//                 fontSize: "1.2rem",
//                 boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
//               }}
//             >
//               PP
//             </div>
//             <span
//               style={{
//                 fontSize: "1.85rem",
//                 fontWeight: "700",
//                 color: "#0f172a",
//                 letterSpacing: "-0.025em",
//               }}
//             >
//               PennyPilot
//             </span>
//           </div>
//         </div>

//         <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
//           <h3
//             style={{
//               fontSize: "1.75rem",
//               fontWeight: "800",
//               color: "#0f172a",
//               margin: "0 0 0.35rem 0",
//             }}
//           >
//             Create Account
//           </h3>
//           <p className="auth-subtitle" style={{ margin: 0 }}>
//             Sign up to begin your automated savings journey.
//           </p>
//         </div>

//         <form className="auth-form" onSubmit={handleSubmit}>
//           <label htmlFor="register-username">Username</label>
//           <input
//             id="register-username"
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//           />

//           <label htmlFor="register-email">E-Mail</label>
//           <input
//             id="register-email"
//             type="email"
//             placeholder="E-Mail"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <label htmlFor="register-password">Password</label>
//           <input
//             id="register-password"
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <label htmlFor="register-confirm-password">Confirm Password</label>
//           <input
//             id="register-confirm-password"
//             type="password"
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//           />

//           <button type="submit" className="auth-primary-btn">
//             Create Account
//           </button>

//           {message && (
//             <p role="alert" className="auth-alert">
//               {message}
//             </p>
//           )}

//           <p style={{ marginTop: "16px", textAlign: "center" }}>
//             Already have an account? <Link to="/login">Login</Link>
//           </p>
//         </form>
//       </section>

//       {/* Side Card with professional financial background image and matching overlay */}
//       <aside 
//         className="auth-card auth-card--side auth-card--register-side"
//         style={{
//           backgroundImage: "linear-gradient(rgba(11, 15, 25, 0.88), rgba(30, 41, 59, 0.92)), url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           color: "#ffffff"
//         }}
//       >
//         <div className="auth-side-inner">
//           <h2 style={{ color: "#ffffff" }}>Already have an account?</h2>
//           <p style={{ color: "#94a3b8" }}>Login to continue tracking your savings goals and accounts.</p>
//           <Link 
//             to="/login" 
//             className="auth-secondary-btn"
//             style={{
//               backgroundColor: "#2563eb",
//               color: "#ffffff",
//               border: "none"
//             }}
//           >
//             Sign In
//           </Link>
//         </div>
//       </aside>
//     </main>
//   );
// }

// export default Register;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const response = await authService.register({
        username,
        email,
        password,
      });

      const resData = response?.data ?? response;
      if (resData && typeof resData === "object" && resData.id) {
        localStorage.setItem("userId", resData.id);
        localStorage.setItem("user", JSON.stringify(resData));
        localStorage.setItem("email", resData.email || email);
        localStorage.setItem("role", resData.role || "USER");
      }

      setMessage("Registration successful");
      navigate("/login", { replace: true });
    } catch (error) {
      setMessage(
        error?.response?.data ||
          error?.response?.data?.message ||
          error?.message ||
          "Registration failed"
      );
    }
  };

  return (
    <main 
      className="auth-shell auth-shell--register"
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
          padding: "2.5rem 3rem",
          backgroundColor: "#ffffff"
        }}
      >
        <div style={{ width: "100%", maxWidth: "400px" }}>
          {/* Logo Mark & Split Brand Name */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "1.25rem" }}>
            <div style={{ 
              background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", 
              color: "#fff", 
              fontWeight: "900", 
              padding: "12px 16px", 
              borderRadius: "16px", 
              fontSize: "1.3rem", 
              boxShadow: "0 10px 20px rgba(37, 99, 235, 0.3)",
              marginBottom: "0.75rem"
            }}>
              PP
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: "800", margin: 0, letterSpacing: "-0.03em" }}>
              <span style={{ color: "#111827" }}>Penny</span>
              <span style={{ color: "#2563eb" }}>Pilot</span>
            </h2>
            <p style={{ color: "#6b7280", fontSize: "0.9rem", marginTop: "0.2rem", fontWeight: "500" }}>
              Your Smart Savings Companion
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", margin: "1rem 0", color: "#9ca3af", fontSize: "0.85rem" }}>
            <span style={{ borderBottom: "1px solid #e5e7eb", flex: 1, marginRight: "1rem" }}></span>
            Create your account
            <span style={{ borderBottom: "1px solid #e5e7eb", flex: 1, marginLeft: "1rem" }}></span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div>
              <label htmlFor="register-username" style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "0.25rem" }}>Username</label>
              <input
                id="register-username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.65rem 0.9rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f8fafc",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label htmlFor="register-email" style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "0.25rem" }}>E-Mail</label>
              <input
                id="register-email"
                type="email"
                placeholder="E-Mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.65rem 0.9rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f8fafc",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label htmlFor="register-password" style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "0.25rem" }}>Password</label>
              <input
                id="register-password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.65rem 0.9rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f8fafc",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label htmlFor="register-confirm-password" style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "0.25rem" }}>Confirm Password</label>
              <input
                id="register-confirm-password"
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.65rem 0.9rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f8fafc",
                  fontSize: "0.9rem",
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
                padding: "0.75rem",
                borderRadius: "0.75rem",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontWeight: "600",
                fontSize: "0.95rem",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(37, 99, 235, 0.35)",
                marginTop: "0.5rem",
                transition: "background-color 0.2s"
              }}
            >
              Create Account →
            </button>

            {message && (
              <p role="alert" className="auth-alert" style={{ color: "#ef4444", fontSize: "0.85rem", textAlign: "center", margin: "0.25rem 0" }}>
                {message}
              </p>
            )}

            <p style={{ marginTop: "0.75rem", textAlign: "center", fontSize: "0.9rem", color: "#4b5563" }}>
              Already have an account? <Link to="/login" style={{ color: "#2563eb", fontWeight: "600", textDecoration: "none" }}>Login</Link>
            </p>
          </form>
        </div>
      </section>

      {/* Right Vibrant Blue Brand Theme Panel */}
      <aside 
        className="auth-card auth-card--side auth-card--register-side"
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

export default Register;