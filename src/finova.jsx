// src/pages/Home.js
import React, { useState } from "react";
import "./Home.css";
import Dashboard from "./Dashboard";
import ITR from "./ITR";
import BudgetPlanner from "./BudgetPlanner";
import ExpenseTracker from "./ExpenseTracker";
import Chatbot from "./Chatbot";
import Help from "./Help";
import finovaLogo from "./favicon.ico.jpeg";


const Home = ({ balance }) => {

  // ✅ MUST be inside component
  const [page, setPage] = useState("home");

  return (
    <div className="home">

      <nav className="navbar">
        <div className="logo-container">
  <img
    src={finovaLogo}
    alt="Finova Logo"
    className="logo-img"
  />
  <h2 className="logo">FINOVA</h2>
</div>
        <div className="nav-links">
          <a onClick={() => setPage("home")}>Home</a>
          <a onClick={() => setPage("itr")}>ITR Filing</a>
           <a onClick={() => setPage("help")}>Help</a>
          <a href="/login">Login</a>
          <a href="/signup">Sign Up</a>
         
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <section className="hero">
            <h1>Smart Finance Made Simple</h1>
            

            <button className="btn" onClick={() => setPage("itr")}>
              File ITR Now
            </button>
          </section>

          <section className="features">
            <div className="card" onClick={() => setPage("itr")}>
              <h3>📄 ITR Filing</h3>
            </div>

            <div className="card" onClick={() => setPage("budget")}>
              <h3>📊 Budget Planner</h3>
            </div>
            <div className="card" onClick={() => setPage("expenses")}>
              <h3>💸 Expense Tracker</h3>
            </div>
            <div className="card" onClick={() => setPage("chatbot")}>
              <h3>🤖 AI Chatbot</h3>
            </div>
          </section>

          <Dashboard />
        </>
      )}

      {/* ITR PAGE */}
      {page === "itr" && <ITR />}
      {/* BUDGET PLANNER PAGE */}
      {page === "budget" && <BudgetPlanner />}
      {/* EXPENSE TRACKER PAGE */}
      {page === "expenses" && <ExpenseTracker />}
      {/* CHATBOT PAGE */}
      {page === "chatbot" && <Chatbot />}
      {/* HELP PAGE */}
      {page === "help" && <Help />}
      <footer className="footer">
  <h3>FINOVA</h3>
  <p>Smart Finance Made Simple</p>
  <p>© 2026 All Rights Reserved</p>
</footer>

    </div>
    
  );
};

export default Home;