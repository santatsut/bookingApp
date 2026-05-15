import React, { useEffect, useState } from "react";
import "./loginForm.css";

export const LoginForm = ({ onClose, onBooking }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [users, setUsers] = useState([]);

const handleLogin = async (e) => {
  e.preventDefault();

  if (!username || !password) {
    console.log("Please fill in all fields");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert("Invalid username or password");
      return;
    }

    console.log("Logged in:", data.user);
    localStorage.setItem("user", JSON.stringify(data.user));

    onClose();

  } catch (error) {
    console.error("Login error:", error);
  }
};

const handleSignup = async (e) => {
  e.preventDefault();

  if (!username || !password) {
    console.log("Please fill in all fields");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert("Invalid username or password");
      return;
    }

    console.log("signed up:", data.user);
    localStorage.setItem("user", JSON.stringify(data.user));

    onClose();

  } catch (error) {
    console.error("signup error:", error);
  }
};

    return (
        <div>
            <div className="login-form">
                <div className="formNavbar">
                    <h2>Login</h2>
                    <button
                        type="button"
                        className="close-button"
                        onClick={onClose}
                    >
                        X
                    </button>
                </div>
                    <form className="form-container" onSubmit={handleLogin}>
                        <label htmlFor="username">Username:</label>
                        <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
                        <label htmlFor="password">Password: </label>
                        <input
  type="password"
  id="password"
  name="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="*******"
/>
                        <div className="form-buttons">
                        <button type="submit">Login</button>
                        <button type="button" onClick={handleSignup}>Sign up</button>
                        </div>
                    </form>
            </div>
        </div>
    );
};

export default LoginForm;