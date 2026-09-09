// // import api from './api';

// // const authService = {
// //   login: async (credentials) => {
// //     // Make sure the endpoint matches your backend exactly
// //     const response = await api.post('/auth/login', credentials);
    
// //     // STRICT FIX FOR T22 & T23: Service must set localStorage!
// //     if (response.data) {
// //       const token = response.data.token || response.data.jwt || response.data;
// //       const role = response.data.role || 'ADMIN';
      
// //       localStorage.setItem('token', token);
// //       localStorage.setItem('role', role);
// //     }
    
// //     return response.data;
// //   },
  
// //   logout: () => {
// //     localStorage.removeItem('token');
// //     localStorage.removeItem('role');
// //   }
// // };

// // export default authService;
// import api from "./api";

// const authService = {
//   login: async (credentials) => {
//     const response = await api.post("/auth/login", credentials);

//     let token = "";
//     let role = "ADMIN";

//     if (typeof response.data === "string") {
//       token = response.data;
//     } else {
//       token =
//         response.data.token ||
//         response.data.jwt ||
//         response.data.accessToken ||
//         "";

//       role =
//         response.data.role ||
//         response.data.user?.role ||
//         "ADMIN";
//     }

//     if (token) {
//       localStorage.setItem("token", token);
//       localStorage.setItem("role", role);
//     }

//     return { token, role };
//   },

//   logout: () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("role");
//   },
// };

// export default authService;
import api from "./api";

const authService = {

  login: async (credentials) => {

    const response = await api.post("/auth/login", credentials);

    // Backend returns only JWT string
    const token = response.data;

    localStorage.setItem("token", token);

    // Default role (change later if backend supports roles)
    localStorage.setItem("role", "ADMIN");

    return {
      token,
      role: "ADMIN",
      user: {
        email: credentials.email
      }
    };
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }

};

export default authService;