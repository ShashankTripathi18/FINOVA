import React, { useState } from "react";

function Dashboard() {
  const [balance, setBalance] = useState(50000);
  const [income, setIncome] = useState(75000);
  const [expenses, setExpenses] = useState(25000);

const [expenseList, setExpenseList] = useState([]);
  const [expenseName, setExpenseName] = useState("");
const [expenseAmount, setExpenseAmount] = useState("");
const [expenseCategory, setExpenseCategory] = useState("Food");
const totalExpenses =
  Number(expenses) +
  expenseList.reduce(
    (sum, item) => sum + item.amount,
    0
  );

const savings = income - totalExpenses;

const addExpense = () => {
  if (!expenseName || !expenseAmount) return;

  const newExpense = {
    id: Date.now(),
    name: expenseName,
    amount: Number(expenseAmount),
    category: expenseCategory,
  };

  setExpenseList([...expenseList, newExpense]);

  setExpenseName("");
  setExpenseAmount("");
};

  return (
    <div className="dashboard">

      <h2>Financial Dashboard</h2>

      <div className="card-container">

        <div className="card">
          <h3>Total Balance</h3>
          <input
            type="number"
            value={balance}
            onChange={(e) => setBalance(Number(e.target.value))}
          />
      
      <div className="expense-section">

  <h2>Expense Tracker</h2>

  <div className="expense-form">

    <input
      type="text"
      placeholder="Expense Name"
      value={expenseName}
      onChange={(e) => setExpenseName(e.target.value)}
    />

    <input
      type="number"
      placeholder="Amount"
      value={expenseAmount}
      onChange={(e) => setExpenseAmount(e.target.value)}
    />

    <select
      value={expenseCategory}
      onChange={(e) => setExpenseCategory(e.target.value)}
    >
      <option>Food</option>
      <option>Travel</option>
      <option>Shopping</option>
      <option>Bills</option>
      <option>Entertainment</option>
    </select>

    <button onClick={addExpense}>
      Add Expense
    </button>

  </div>

  {expenseList.map((item) => (
    <div className="expense-item" key={item.id}>
      <span>
        {item.name} ({item.category})
      </span>

      <strong>₹{item.amount}</strong>
    </div>
  ))}

</div>
          <p>₹{balance.toLocaleString()}</p>
        </div>

        <div className="card">
          <h3>Monthly Income</h3>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
          />
          <p>₹{income.toLocaleString()}</p>
        </div>

        <div className="card">
          <h3>Total Expenses</h3>
          <input
            type="number"
            value={expenses}
            onChange={(e) => setExpenses(Number(e.target.value))}
          />
          <p>₹{expenses.toLocaleString()}</p>
        </div>

        <div className="card">
          <h3>Total Savings</h3>
          <p>₹{savings.toLocaleString()}</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;