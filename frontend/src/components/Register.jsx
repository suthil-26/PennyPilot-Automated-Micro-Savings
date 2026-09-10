// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import authService from "../services/authService";

// function Register() {
//   const [email, setEmail] =
//     useState("");

//   const [password, setPassword] =
//     useState("");

//   const [role, setRole] =
//     useState("USER");

//   const [message, setMessage] =
//     useState("");

//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     try {
//       await authService.register({
//         email,
//         password,
//         role
//       });

//       setMessage(
//         "Registration successful"
//       );

//       navigate("/login");
//     } catch (error) {
//       setMessage(
//         error.response?.data?.message ||
//           "Registration failed"
//       );
//     }
//   };

//   return (
//     <main
//       style={{
//         minHeight: "75vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "2rem 1rem"
//       }}
//     >
//       <div
//         className="form-container"
//         style={{
//           width: "100%",
//           maxWidth: "420px",
//           background: "#ffffff",
//           borderRadius: "0.75rem",
//           border: "1px solid #e2e8f0",
//           padding: "2.5rem 2rem",
//           boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02)"
//         }}
//       >
//         <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
//           <h1
//             style={{
//               fontSize: "1.75rem",
//               fontWeight: "800",
//               color: "#0f172a",
//               letterSpacing: "-0.025em",
//               margin: 0
//             }}
//           >
//             Register
//           </h1>
//           <p
//             style={{
//               color: "#64748b",
//               fontSize: "0.875rem",
//               marginTop: "0.35rem"
//             }}
//           >
//             Create an account to start your automated savings journey.
//           </p>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             gap: "1.25rem"
//           }}
//         >
//           <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//             <label
//               htmlFor="register-email"
//               style={{
//                 fontSize: "0.8125rem",
//                 fontWeight: "600",
//                 color: "#475569"
//               }}
//             >
//               Email
//             </label>

//             <input
//               id="register-email"
//               className="form-control"
//               type="email"
//               placeholder="Enter email"
//               value={email}
//               onChange={(event) =>
//                 setEmail(event.target.value)
//               }
//               required
//               style={{
//                 width: "100%",
//                 padding: "0.625rem 0.875rem",
//                 borderRadius: "0.5rem",
//                 border: "1px solid #cbd5e1",
//                 fontSize: "0.875rem",
//                 outline: "none",
//                 backgroundColor: "#ffffff",
//                 boxSizing: "border-box"
//               }}
//             />
//           </div>

//           <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//             <label
//               htmlFor="register-password"
//               style={{
//                 fontSize: "0.8125rem",
//                 fontWeight: "600",
//                 color: "#475569"
//               }}
//             >
//               Password
//             </label>

//             <input
//               id="register-password"
//               className="form-control"
//               type="password"
//               placeholder="Enter password"
//               value={password}
//               onChange={(event) =>
//                 setPassword(
//                   event.target.value
//                 )
//               }
//               required
//               style={{
//                 width: "100%",
//                 padding: "0.625rem 0.875rem",
//                 borderRadius: "0.5rem",
//                 border: "1px solid #cbd5e1",
//                 fontSize: "0.875rem",
//                 outline: "none",
//                 backgroundColor: "#ffffff",
//                 boxSizing: "border-box"
//               }}
//             />
//           </div>

//           <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//             <label
//               htmlFor="register-role"
//               style={{
//                 fontSize: "0.8125rem",
//                 fontWeight: "600",
//                 color: "#475569"
//               }}
//             >
//               Role
//             </label>

//             <select
//               id="register-role"
//               className="form-control"
//               value={role}
//               onChange={(event) =>
//                 setRole(event.target.value)
//               }
//               style={{
//                 width: "100%",
//                 padding: "0.625rem 0.875rem",
//                 borderRadius: "0.5rem",
//                 border: "1px solid #cbd5e1",
//                 fontSize: "0.875rem",
//                 outline: "none",
//                 backgroundColor: "#ffffff",
//                 boxSizing: "border-box"
//               }}
//             >
//               <option value="USER">
//                 USER
//               </option>

//               <option value="ADMIN">
//                 ADMIN
//               </option>
//             </select>
//           </div>

//           <button
//             type="submit"
//             className="btn btn-primary"
//             style={{
//               width: "100%",
//               padding: "0.75rem 1.5rem",
//               borderRadius: "0.5rem",
//               backgroundColor: "#2563eb",
//               color: "#ffffff",
//               fontWeight: "600",
//               fontSize: "0.9375rem",
//               border: "none",
//               cursor: "pointer",
//               boxShadow: "0 2px 4px rgba(37, 99, 235, 0.25)",
//               transition: "background-color 0.15s ease",
//               marginTop: "0.5rem"
//             }}
//           >
//             Register
//           </button>

//           {message && (
//             <p
//               role="alert"
//               style={{
//                 margin: "0.5rem 0 0 0",
//                 padding: "0.75rem 1rem",
//                 borderRadius: "0.5rem",
//                 backgroundColor: "#fef2f2",
//                 border: "1px solid #fecaca",
//                 color: "#dc2626",
//                 fontSize: "0.875rem",
//                 fontWeight: "500",
//                 textAlign: "center"
//               }}
//             >
//               {message}
//             </p>
//           )}
//         </form>
//       </div>
//     </main>
//   );
// }

// export default Register;

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import authService from "../services/authService";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      console.log("Register request payload:", { email, password, role });

      const response = await authService.register({
        email,
        password,
        role
      });

      console.log("Register response:", response);

      setMessage("Registration successful");
      navigate("/login");
    } catch (error) {
      console.error("Register error:", error);
      setMessage(
        error?.response?.data?.message ||
        error?.response?.data ||
        error?.message ||
        "Registration failed"
      );
    }
  };

  return (
    <main
      style={{
        minHeight: "75vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem"
      }}
    >
      <div
        className="form-container"
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#ffffff",
          borderRadius: "0.75rem",
          border: "1px solid #e2e8f0",
          padding: "2.5rem 2rem",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02)"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: "800",
              color: "#0f172a",
              letterSpacing: "-0.025em",
              margin: 0
            }}
          >
            Register
          </h1>
          <p
            style={{
              color: "#64748b",
              fontSize: "0.875rem",
              marginTop: "0.35rem"
            }}
          >
            Create an account to start your automated savings journey.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            <label
              htmlFor="register-email"
              style={{
                fontSize: "0.8125rem",
                fontWeight: "600",
                color: "#475569"
              }}
            >
              Email
            </label>

            <input
              id="register-email"
              className="form-control"
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "0.875rem",
                outline: "none",
                backgroundColor: "#ffffff",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            <label
              htmlFor="register-password"
              style={{
                fontSize: "0.8125rem",
                fontWeight: "600",
                color: "#475569"
              }}
            >
              Password
            </label>

            <input
              id="register-password"
              className="form-control"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "0.875rem",
                outline: "none",
                backgroundColor: "#ffffff",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            <label
              htmlFor="register-role"
              style={{
                fontSize: "0.8125rem",
                fontWeight: "600",
                color: "#475569"
              }}
            >
              Role
            </label>

            <select
              id="register-role"
              className="form-control"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                fontSize: "0.875rem",
                outline: "none",
                backgroundColor: "#ffffff",
                boxSizing: "border-box"
              }}
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: "100%",
              padding: "0.75rem 1.5rem",
              borderRadius: "0.5rem",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "0.9375rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 2px 4px rgba(37, 99, 235, 0.25)",
              transition: "background-color 0.15s ease",
              marginTop: "0.5rem"
            }}
          >
            Register
          </button>

          {message && (
            <p
              role="alert"
              style={{
                margin: "0.5rem 0 0 0",
                padding: "0.75rem 1rem",
                borderRadius: "0.5rem",
                backgroundColor: message === "Registration successful" ? "#ecfdf5" : "#fef2f2",
                border: message === "Registration successful" ? "1px solid #a7f3d0" : "1px solid #fecaca",
                color: message === "Registration successful" ? "#047857" : "#dc2626",
                fontSize: "0.875rem",
                fontWeight: "500",
                textAlign: "center"
              }}
            >
              {message}
            </p>
          )}

          <p style={{ textAlign: "center", marginTop: "0.5rem" }}>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export default Register;