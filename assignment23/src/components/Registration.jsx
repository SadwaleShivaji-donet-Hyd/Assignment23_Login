import React, { useState } from "react";

export default function RegistrationForm({ onRegisterSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: ""
  });
  const [errors, setErrors] = useState({});

  const emailValid = /\S+@\S+\.\S+/.test(form.email);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.email.trim()) e.email = "Email required";
    else if (!emailValid) e.email = "Invalid email";
    if (!form.password) e.password = "Password required";
    if (!form.confirmPassword) e.confirmPassword = "Confirm password required";
    if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // create user object (do not store password in plain text for real apps)
      const user = {
        name: form.name.trim(),
        email: form.email.trim(),
        // storing age if provided; convert to number if needed
        age: form.age ? form.age.trim() : "N/A"
      };
      onRegisterSuccess(user);
      // clear form
      setForm({ name: "", email: "", password: "", confirmPassword: "", age: "" });
    }
  };

  return (
    <div className="form-box">
      <h3>Registration</h3>
      <form onSubmit={handleSubmit} noValidate>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        {errors.name && <p className="error-text">{errors.name}</p>}

        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        {errors.email && <p className="error-text">{errors.email}</p>}

        <input name="age" placeholder="Age (optional)" value={form.age} onChange={handleChange} />

        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        {errors.password && <p className="error-text">{errors.password}</p>}

        <input type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} />
        {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
