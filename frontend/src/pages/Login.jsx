import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/login",
        user
      );

      const token = response.data;

      console.log("TOKEN:", token);

      // Check whether backend returned a valid JWT
      if (
        !token ||
        typeof token !== "string" ||
        token.split(".").length !== 3
      ) {

        alert("Invalid Credentials");
        return;
      }

      localStorage.setItem(
        "token",
        token
      );

      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      console.log("PAYLOAD:", payload);

      const role = payload.role;

      localStorage.setItem(
        "role",
        role
      );

      alert("Login Successful");

      if (role === "ADMIN") {

        navigate("/admin");

      } else if (role === "USER") {

        navigate("/user");

      } else {

        alert("Unknown Role");
      }

    } catch (error) {

      console.error(error);

      alert("Login Failed");
    }
  };

  return (

    <div className="container">

      <h1 className="title">Login</h1>

      <input
        className="input-box"
        placeholder="Enter Email"
        onChange={(e) =>
          setUser({
            ...user,
            email: e.target.value
          })
        }
      />

      <input
        className="input-box"
        type="password"
        placeholder="Enter Password"
        onChange={(e) =>
          setUser({
            ...user,
            password: e.target.value
          })
        }
      />

      <button
        className="btn"
        onClick={handleLogin}
      >
        Login
      </button>

    </div>
  );
}

export default Login;