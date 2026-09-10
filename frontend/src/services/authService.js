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

    const token =
      typeof response.data === "string"
        ? response.data
        : response.data?.token ||
          response.data?.jwt ||
          response.data?.accessToken ||
          "";

    const role = response.data?.role || "ADMIN";

    localStorage.setItem("token", token);
    localStorage.setItem("role", role);

    return {
      token,
      role,
      data: response.data,
    };
  },

  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
  },
};

export default authService;