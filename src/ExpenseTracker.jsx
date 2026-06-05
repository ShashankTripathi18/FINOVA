import React, { useState } from "react";
import "./expense.css";

function ExpenseTracker() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    type: "Expense",
    category: "Food",
    amount: "",
    description: "",
  });

  const addTransaction = () => {
    if (!form.amount || !form.description) return;

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
      date: new Date().toLocaleDateString(),
    };

    setTransactions([newTransaction, ...transactions]);

    setForm({
      type: "Expense",
      category: "Food",
      amount: "",
      description: "",
    });
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  const savingsRate =
    income > 0 ? (((income - expense) / income) * 100).toFixed(1) : 0;

  const filteredTransactions = transactions.filter(
    (t) =>
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
  );

  let healthScore = 50;

  if (savingsRate > 20) healthScore += 30;
  if (balance > 0) healthScore += 20;

  let healthStatus = "Needs Improvement";

  if (healthScore >= 90) healthStatus = "Excellent";
  else if (healthScore >= 70) healthStatus = "Good";

  return (
    <div className="expense-page">

      <h1>💸 Advanced Expense Tracker</h1>

      {/* Summary Cards */}
      <div className="summary-grid">

        <div className="summary-card">
          <h3>Total Income</h3>
          <h2>₹{income}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Expense</h3>
          <h2>₹{expense}</h2>
        </div>

        <div className="summary-card">
          <h3>Balance</h3>
          <h2>₹{balance}</h2>
        </div>

        <div className="summary-card">
          <h3>Savings Rate</h3>
          <h2>{savingsRate}%</h2>
        </div>

      </div>

      {/* Form */}
      <div className="tracker-card">

        <h2>Add Transaction</h2>

        <select
          value={form.type}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
        >
          <option>Expense</option>
          <option>Income</option>
        </select>

        <select
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Rent</option>
          <option>Bills</option>
          <option>Healthcare</option>
          <option>Salary</option>
          <option>Other</option>
        </select>

        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <button onClick={addTransaction}>
          Add Transaction
        </button>

      </div>

      {/* Search */}
      <div className="tracker-card">
        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* AI Insights */}
      <div className="tracker-card">

        <h2>🤖 Smart Insights</h2>

        {expense > income && (
          <p>⚠ Expenses are higher than income.</p>
        )}

        {savingsRate > 20 && (
          <p>✅ Great savings habit.</p>
        )}

        {savingsRate < 10 && income > 0 && (
          <p>💡 Try reducing non-essential spending.</p>
        )}

      </div>

      {/* Financial Health */}
      <div className="tracker-card">

        <h2>🏆 Financial Health Score</h2>

        <h1>{healthScore}/100</h1>

        <p>{healthStatus}</p>

      </div>

      {/* Transactions */}
      <div className="tracker-card">

        <h2>Recent Transactions</h2>

        {filteredTransactions.map((t) => (
          <div key={t.id} className="transaction">

            <span>{t.date}</span>

            <span>{t.category}</span>

            <span>{t.description}</span>

            <span>₹{t.amount}</span>

            <button
              className="delete-btn"
              onClick={() => deleteTransaction(t.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ExpenseTracker;