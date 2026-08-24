 import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/authSlice";
import AuthService from "../services/authService";

function Login() {

  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [type, setType] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await AuthService.login({
        email,
        password
      });


      localStorage.setItem(
        "token",
        response.token
      );


      localStorage.setItem(
        "role",
        response.role
      );


      dispatch(
        login(response)
      );


      setType("success");
      setMessage("Login successful");


      setTimeout(() => {
        setMessage("");
      }, 3000);


    } catch(error) {


      if(error.response && error.response.status === 401){

        localStorage.removeItem("token");
        localStorage.removeItem("role");

      }


      setType("warning");
      setMessage("Login failed");


      setTimeout(() => {
        setMessage("");
      }, 3000);

    }

  };


  return (

    <div>

      <h2>Login</h2>


      {message && (

        <div className={type}>

          {message}

        </div>

      )}



      <form onSubmit={handleLogin}>


        <input

          type="email"

          placeholder="Enter email"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

        />



        <input

          type="password"

          placeholder="Enter password"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

        />



        <button type="submit">

          Login

        </button>


      </form>


    </div>

  );

}


export default Login;