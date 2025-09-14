// App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import GuestShortener from "./components/GuestShortener";
import "./App.css";

function App() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [guestUrls, setGuestUrls] = useState([]);


  // 🔑 Check auth once on load
  useEffect(() => {
    async function checkAuth() {      
      try {
        const response = await fetch("/api/auth/verify", {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        if (response.ok) {
          
          const data = await response.json();
          if (data.success ) {            
            setUser(data.user);
            setIsAuthenticated(true);
            setGuestUrls(data.user.history || [])

          }
        }
      } catch (error) {
        console.error("Auth check failed:", error);
      } finally {
        setAuthChecked(true);
      }
    }

    checkAuth();
  }, []);

  // 🔑 Handle login
  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    setGuestUrls(
      userData.role === "guest"
        ? JSON.parse(localStorage.getItem("guestUrls")) || []
        : userData.history || []
    );
  };

  // 🔑 Handle logout
  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout/", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setIsAuthenticated(false);
        setUser(null);
        setGuestUrls([]);
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // 🔑 Add guest URL
  const addGuestUrl = (newUrl) => {
    const updatedUrls = [...guestUrls, newUrl];
    setGuestUrls(updatedUrls);
    localStorage.setItem("guestUrls", JSON.stringify(updatedUrls));
  };

  // 🔑 Show loading until auth check completes
  if (!authChecked) return <div className="loading">Loading...</div>;

  return (
    <Router>
      <div className="App">
        <Navbar isAuthenticated={isAuthenticated} role={user?.role} onLogout={handleLogout} />
        <Routes>
          <Route
            path="/"
            element={              
              !isAuthenticated || !user ? (
                <LandingPage />
              ) : user?.role === "guest" ? (
                <Navigate to="/guest" replace />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            }
          />
          <Route
            path="/login"
            element={isAuthenticated && user?.role !== "guest" ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />}
          />
          <Route
            path="/signup"
            element={isAuthenticated && user?.role !== "guest" ? <Navigate to="/dashboard" replace /> : <Signup onLogin={handleLogin} />}
          />

          <Route
            path="/guest"
            element={
                <GuestShortener guestUrls={guestUrls} addGuestUrl={addGuestUrl}  setIsAuthenticated={setIsAuthenticated}  setUser={setUser}/>            
            }
          />

          <Route
            path="/dashboard"
            element={
              isAuthenticated && user?.role !== "guest" ? (
                <Dashboard user={user} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
