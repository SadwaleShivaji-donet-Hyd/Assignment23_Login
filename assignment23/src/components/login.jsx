import React, { useState } from "react";

export default function LoginForm({ storedUser, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // for demo only
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Email and password are required");
      return;
    }

    // Simple demo auth: compare email to stored user email.
    // In real app you'd verify via server; password is not compared here (demo).
    if (!storedUser) {
      setError("No registered user found. Please register first.");
      return;
    }

    if (email.trim().toLowerCase() !== storedUser.email.toLowerCase()) {
      setError("Email does not match registered account.");
      return;
    }

    // success -> pass stored user to parent
    onLoginSuccess(storedUser);
  };

  return (
    <div className="form-box">
      <h3>Login</h3>
      <form onSubmit={handleSubmit} noValidate>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
