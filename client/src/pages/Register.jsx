import React, { useState } from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
     
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Sending:", { name, email, password });

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("Account created successfully!");
      navigate("/login");
    } catch (err) {
      console.error("Register error:", err.response || err);
      alert(
        err.response?.data?.error || "Error creating account. Check console for details."
      );
    }
  };

  return (
    <div className="container">
      <div className="login">
        <div className="container-inner">
          <h1>Register</h1>
          <form autoComplete="off" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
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
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <div className="check-forgot">
              <label>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
            </div>
            <button type="submit">Register</button>
          </form>
        </div>
      </div>

      <div className="register">
        <div className="container-inner">
          <i className="fas fa-sign-in-alt fa-5x"></i>
          <h2>Welcome!</h2>
          <p>Already have an account?</p>
          <Link to="/login">
            <button>
              Log in <i className="fas fa-arrow-circle-right"></i>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
