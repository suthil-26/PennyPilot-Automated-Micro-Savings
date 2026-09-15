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
    <main className="auth-shell auth-shell--register" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "100vh", backgroundColor: "#ffffff", fontFamily: "Inter, sans-serif" }}>
      {/* Left Column: Form Section */}
      <section className="auth-card auth-card--form" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "3rem", boxSizing: "border-box" }}>
        <div style={{ width: "100%", maxWidth: "420px" }}>
          
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1.25rem",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  backgroundColor: "#2563eb",
                  color: "#fff",
                  fontWeight: "bold",
                  padding: "10px 14px",
                  borderRadius: "10px",
                  fontSize: "1.2rem",
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
                }}
              >
                PP
              </div>
              <span
                style={{
                  fontSize: "1.85rem",
                  fontWeight: "700",
                  color: "#0f172a",
                  letterSpacing: "-0.025em",
                }}
              >
                PennyPilot
              </span>
            </div>
          </div>

          <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            <h3
              style={{
                fontSize: "1.75rem",
                fontWeight: "800",
                color: "#0f172a",
                margin: "0 0 0.35rem 0",
              }}
            >
              Create Account
            </h3>
            <p className="auth-subtitle" style={{ margin: 0, color: "#64748b" }}>
              Sign up to begin your automated savings journey.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
            <label htmlFor="register-username" style={{ marginBottom: "0.3rem", fontWeight: "700", color: "#334155", fontSize: "0.85rem" }}>Username</label>
            <input
              id="register-username"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", fontSize: "0.95rem", outline: "none", marginBottom: "1rem", boxSizing: "border-box" }}
            />

            <label htmlFor="register-email" style={{ marginBottom: "0.3rem", fontWeight: "700", color: "#334155", fontSize: "0.85rem" }}>E-Mail</label>
            <input
              id="register-email"
              type="email"
              placeholder="E-Mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", fontSize: "0.95rem", outline: "none", marginBottom: "1rem", boxSizing: "border-box" }}
            />

            <label htmlFor="register-password" style={{ marginBottom: "0.3rem", fontWeight: "700", color: "#334155", fontSize: "0.85rem" }}>Password</label>
            <input
              id="register-password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", fontSize: "0.95rem", outline: "none", marginBottom: "1rem", boxSizing: "border-box" }}
            />

            <label htmlFor="register-confirm-password" style={{ marginBottom: "0.3rem", fontWeight: "700", color: "#334155", fontSize: "0.85rem" }}>Confirm Password</label>
            <input
              id="register-confirm-password"
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", fontSize: "0.95rem", outline: "none", marginBottom: "1.25rem", boxSizing: "border-box" }}
            />

            <button type="submit" className="auth-primary-btn" style={{ width: "100%", padding: "0.9rem", borderRadius: "0.75rem", background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", color: "#fff", fontWeight: "700", fontSize: "1rem", border: "none", cursor: "pointer", boxShadow: "0 10px 20px rgba(37, 99, 235, 0.25)" }}>
              Create Account →
            </button>

            {message && (
              <p role="alert" className="auth-alert" style={{ marginTop: "1rem", padding: "0.75rem", backgroundColor: "#fef2f2", color: "#dc2626", borderRadius: "8px", fontWeight: "600", textAlign: "center" }}>
                {message}
              </p>
            )}

            <p style={{ marginTop: "1.25rem", textAlign: "center", color: "#64748b", fontSize: "0.9rem" }}>
              Already have an account? <Link to="/login" style={{ color: "#2563eb", fontWeight: "700", textDecoration: "none" }}>Login</Link>
            </p>
          </form>
        </div>
      </section>

      {/* Right Column: Vibrant Professional Blue Brand Side */}
      <aside 
        className="auth-card auth-card--side auth-card--register-side"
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
            Already have<br />an account?
          </h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(255, 255, 255, 0.85)", lineHeight: "1.6", margin: "0 0 2.5rem 0" }}>
            Login to continue tracking your savings goals and accounts.
          </p>
          <Link 
            to="/login" 
            className="auth-secondary-btn"
            style={{
              display: "inline-block",
              padding: "0.85rem 2.25rem",
              borderRadius: "9999px",
              backgroundColor: "#ffffff",
              color: "#1d4ed8",
              fontWeight: "700",
              textDecoration: "none",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)"
            }}
          >
            Sign In
          </Link>
        </div>
      </aside>
    </main>
  );
}

export default Register;