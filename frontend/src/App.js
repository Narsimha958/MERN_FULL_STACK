import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";

// Pages
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";

function App() {
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/"); // redirect to login page
  };

  return (
    <div>
      <header className="app-header">
        <h1>💰 Personal Expense Manager</h1>
        <nav className="nav-bar">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/add-expense" className="nav-link">Add Expense</Link>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-expense" element={<AddExpense />} />
        </Routes>
      </main>

      <footer className="app-footer">© 2025 Personal Expense Manager</footer>
    </div>
  );
}

// Wrap App with Router so useNavigate works
export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
