import React, { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <div className="login">
        <div className="container-inner">
          <h1>Log in</h1>
          <form autoComplete="off" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="check-forgot">
              <label>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
            </div>
            <button type="submit">log in</button>
          </form>

          <ul>
            <li><i className="fab fa-facebook-f fa-2x"></i></li>
            <li><i className="fab fa-twitter fa-2x"></i></li>
            <li><i className="fab fa-github fa-2x"></i></li>
            <li><i className="fab fa-linkedin-in fa-2x"></i></li>
          </ul>
        </div>
      </div>

      <div className="register">
        <div className="container-inner">
          <i className="fas fa-user-plus fa-5x"></i>
          <h2>Hello, friend!</h2>
          <p>Don't have account!</p>
          <Link to="/register">
            <button>
              Register <i className="fas fa-arrow-circle-right"></i>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
