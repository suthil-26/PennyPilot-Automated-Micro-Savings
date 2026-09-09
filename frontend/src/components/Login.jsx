// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";

// import authService from "../services/authService";
// import { loginSuccess } from "../store/slices/authSlice";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     try {
//       const data = await authService.login({
//         email,
//         password
//       });

//       const responseData = data?.data || data;

//       const token =
//         responseData?.token ||
//         responseData?.jwt ||
//         responseData?.accessToken ||
//         "";

//       const role =
//         responseData?.role ||
//         responseData?.user?.role ||
//         "ADMIN";

//       const user =
//         responseData?.user || {
//           email,
//           role
//         };

//       localStorage.setItem("token", token);
//       localStorage.setItem("role", role);

//       dispatch(
//         loginSuccess({
//           user,
//           token,
//           role
//         })
//       );

//       navigate("/dashboard");
//     } catch (error) {
//       alert(
//         error?.response?.data?.message ||
//         error?.message ||
//         "Login failed"
//       );
//     }
//   };

//   return (
//     <main>
//       <h1>Login</h1>

//       <form onSubmit={handleSubmit}>
//         <label htmlFor="login-email">
//           Email
//         </label>

//         <input
//           id="login-email"
//           type="email"
//           placeholder="e.g. saver@pennypilot.com"
//           value={email}
//           onChange={(event) =>
//             setEmail(event.target.value)
//           }
//           required
//         />

//         <label htmlFor="login-password">
//           Password
//         </label>

//         <input
//           id="login-password"
//           type="password"
//           placeholder="Enter password"
//           value={password}
//           onChange={(event) =>
//             setPassword(event.target.value)
//           }
//           required
//         />

//         <button type="submit">
//           Login
//         </button>
//       </form>
//     </main>
//   );
// }

// export default Login;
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

  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Login button clicked");

    try {
      const response = await authService.login({
        email,
        password,
      });

      console.log("Backend Response:", response);

      // Your backend returns only JWT token
      const token = typeof response === "string" ? response : response.token;

      localStorage.setItem("token", token);
      localStorage.setItem("role", "ADMIN");

      dispatch(
        loginSuccess({
          token,
          role: "ADMIN",
          user: {
            email,
            role: "ADMIN",
          },
        })
      );

      alert("Login Successful");

      // Dashboard route is "/"
      navigate("/");
    } catch (error) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Login failed"
      );
    }
  };

  return (
    <main>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>

        <input
          id="login-email"
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br />
        <br />

        <label htmlFor="login-password">Password</label>

        <input
          id="login-password"
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">
          Login
        </button>
      </form>
    </main>
  );
}

export default Login;