import React, { useEffect, useState } from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import UserProfileCard from "./components/UserProfileCard";
import LoginForm from "./components/login";
import RegistrationForm from "./components/Registration";
import "./App.css";

function App() {
  const [userFromStorage, setUserFromStorage] = useState(null);
  const [view, setView] = useState("home");
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("myapp_user");
    if (raw) setUserFromStorage(JSON.parse(raw));
  }, []);

  const handleRegisterSuccess = (newUser) => {
    localStorage.setItem("myapp_user", JSON.stringify(newUser));
    setUserFromStorage(newUser);
    setView("login");
    alert("Registration successful! Please login.");
  };

  const handleLoginSuccess = (user) => {
    setLoggedInUser(user);
    setView("profile");
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setView("home");
  };

  return (
    <div className="app-root">
  
      <Header />

      <main className="main-content">
        {view === "home" && (
          <div className="card center-card">
            <h3 className="card-title">Welcome</h3>

            {userFromStorage ? (
              <>
                <p className="muted">We found an account. Please login to view your profile.</p>
                <div className="btn-row">
                  <button className="btn primary" onClick={() => setView("login")}>Login</button>
                </div>
              </>
            ) : (
              <>
                <p className="muted">No account found. Please register to create one.</p>
                <div className="btn-row">
                  <button className="btn primary" onClick={() => setView("register")}>Register</button>
                </div>
              </>
            )}
          </div>
        )}

        {view === "login" && (
          <div className="card center-card">
            <LoginForm storedUser={userFromStorage} onLoginSuccess={handleLoginSuccess} />
            <div className="form-links">
              <span>Don't have an account?</span>
              <button className="link-btn" onClick={() => setView("register")}>Register</button>
            </div>
            <div className="form-links">
              <button className="link-btn" onClick={() => setView("home")}>Back</button>
            </div>
          </div>
        )}

        {view === "register" && (
          <div className="card center-card">
            <RegistrationForm onRegisterSuccess={handleRegisterSuccess} />
            <div className="form-links">
              <span>Already have an account?</span>
              <button className="link-btn" onClick={() => setView("login")}>Login</button>
            </div>
            <div className="form-links">
              <button className="link-btn" onClick={() => setView("home")}>Back</button>
            </div>
          </div>
        )}

        {view === "profile" && loggedInUser && (
          <div className="card center-card">
            <UserProfileCard name={loggedInUser.name} email={loggedInUser.email} age={loggedInUser.age} />
            <div className="btn-row">
              <button className="btn secondary" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
