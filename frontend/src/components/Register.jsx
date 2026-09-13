// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import authService from "../services/authService";

// function Register() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("USER");
//   const [message, setMessage] = useState("");

//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     try {
//       await authService.register({
//         email,
//         password,
//         role,
//       });

//       setMessage("Registration successful");
//       navigate("/login", { replace: true });
//     } catch (error) {
//       setMessage(
//         error?.response?.data?.message ||
//           error?.response?.data ||
//           error?.message ||
//           "Registration failed"
//       );
//     }
//   };

//   return (
//     <main className="auth-shell auth-shell--register">
//       <section className="auth-card auth-card--form">
//         <div className="auth-brand">
//   <div className="auth-brand-mark">PP</div>
//   <span
//     style={{
//       fontSize: "2.5rem",
//       fontWeight: "900",
//       letterSpacing: "-0.04em",
//     }}
//   >
//     PennyPilot
//   </span>
// </div>

//         <h3 className="auth-title">Create Account</h3>
//         <p className="auth-subtitle">
//           Sign up to begin your automated savings journey.
//         </p>

//         <form className="auth-form" onSubmit={handleSubmit}>
//           <label htmlFor="register-email">Email</label>
//           <input
//             id="register-email"
//             type="email"
//             placeholder="Enter email"
//             value={email}
//             onChange={(event) => setEmail(event.target.value)}
//             required
//           />

//           <label htmlFor="register-password">Password</label>
//           <input
//             id="register-password"
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(event) => setPassword(event.target.value)}
//             required
//           />

//           <label htmlFor="register-role">Role</label>
//           <select
//             id="register-role"
//             value={role}
//             onChange={(event) => setRole(event.target.value)}
//           >
//             <option value="USER">USER</option>
//             <option value="ADMIN">ADMIN</option>
//           </select>

//           <button type="submit" className="auth-primary-btn">
//             Register
//           </button>

//           {message && (
//             <p role="alert" className="auth-alert">
//               {message}
//             </p>
//           )}

//           <p style={{ marginTop: "14px", textAlign: "center" }}>
//             Already have an account? <Link to="/login">Login</Link>
//           </p>
//         </form>
//       </section>

//       <aside className="auth-card auth-card--side auth-card--register-side">
//         <div className="auth-side-inner">
//           <h2>Already have an account?</h2>
//           <p>
//             Login to continue tracking your savings goals and accounts.
//           </p>

//           <Link to="/login" className="auth-secondary-btn">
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

    // Validate that password and confirm password match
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

      // Optional: If the backend returns the created user object upon registration,
      // we can cache it so the user session is pre-populated.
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
    <main className="auth-shell auth-shell--register">
      <section className="auth-card auth-card--form">
        <div
          className="auth-brand"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "14px",
            width: "100%",
            marginBottom: "35px",
          }}
        >
          <div className="auth-brand-mark">PP</div>
          <span
            style={{
              fontSize: "2.6rem",
              fontWeight: "900",
              letterSpacing: "-0.04em",
              color: "#121a35",
            }}
          >
            PennyPilot
          </span>
        </div>

        <h3 className="auth-title">Create Account</h3>
        <p className="auth-subtitle">
          Sign up to begin your automated savings journey.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="register-username">Username</label>
          <input
            id="register-username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label htmlFor="register-email">E-Mail</label>
          <input
            id="register-email"
            type="email"
            placeholder="E-Mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label htmlFor="register-confirm-password">Confirm Password</label>
          <input
            id="register-confirm-password"
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-primary-btn">
            Create Account
          </button>

          {message && (
            <p role="alert" className="auth-alert">
              {message}
            </p>
          )}

          <p style={{ marginTop: "16px", textAlign: "center" }}>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </section>

      <aside className="auth-card auth-card--side auth-card--register-side">
        <div className="auth-side-inner">
          <h2>Already have an account?</h2>
          <p>Login to continue tracking your savings goals and accounts.</p>
          <Link to="/login" className="auth-secondary-btn">
            Sign In
          </Link>
        </div>
      </aside>
    </main>
  );
}

export default Register;