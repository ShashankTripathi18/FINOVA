import { useState } from "react";
import "./budget.css";

function BudgetPlanner() {
  const [income, setIncome] = useState("");
  const [data, setData] = useState({
    food: "",
    rent: "",
    travel: "",
    shopping: "",
    other: "",
  });

  const [result, setResult] = useState(null);
  const [insights, setInsights] = useState([]);

  const handle = (key, value) => {
    setData({ ...data, [key]: value });
  };

  const analyze = () => {
    const inc = Number(income);

    const food = Number(data.food);
    const rent = Number(data.rent);
    const travel = Number(data.travel);
    const shopping = Number(data.shopping);
    const other = Number(data.other);

    const total = food + rent + travel + shopping + other;
    const remaining = inc - total;
    const savingsRate = inc ? ((remaining / inc) * 100).toFixed(1) : 0;

    // 📊 Category percentages
    const percent = (val) => inc ? ((val / inc) * 100).toFixed(1) : 0;

    // 🤖 Smart Insights (UPGRADED LOGIC)
    let tips = [];

    if (food > inc * 0.25) tips.push("🍔 Food spending is high (>25%). Reduce eating out.");
    if (rent > inc * 0.5) tips.push("🏠 Rent is consuming half your income. Consider budget housing options.");
    if (travel > inc * 0.2) tips.push("🚗 Travel expenses are high. Use cheaper commute options.");
    if (shopping > inc * 0.2) tips.push("🛍️ Shopping is above safe limit. Avoid impulse buying.");

    if (savingsRate >= 30) tips.push("💰 Excellent savings habit! You're financially strong.");
    else if (savingsRate >= 15) tips.push("👍 Good savings, but can be improved.");
    else tips.push("⚠️ Low savings rate. Try reducing non-essential expenses.");

    setResult({
      total,
      remaining,
      savingsRate,
      breakdown: {
        food: percent(food),
        rent: percent(rent),
        travel: percent(travel),
        shopping: percent(shopping),
        other: percent(other),
      },
    });

    setInsights(tips);
  };

  return (
    <div className="bp-dashboard">

      <h1 className="title">📊 Financial Budget Dashboard</h1>

      {/* INPUT SECTION */}
      <div className="grid">

        <div className="card input-card">
          <h2>Enter Monthly Data</h2>

          <input
            placeholder="Monthly Income"
            type="number"
            onChange={(e) => setIncome(e.target.value)}
          />

          <input placeholder="Food" type="number" onChange={(e) => handle("food", e.target.value)} />
          <input placeholder="Rent" type="number" onChange={(e) => handle("rent", e.target.value)} />
          <input placeholder="Travel" type="number" onChange={(e) => handle("travel", e.target.value)} />
          <input placeholder="Shopping" type="number" onChange={(e) => handle("shopping", e.target.value)} />
          <input placeholder="Other" type="number" onChange={(e) => handle("other", e.target.value)} />

          <button onClick={analyze}>Analyze Budget</button>
        </div>

        {/* STATS CARDS */}
        {result && (
          <div className="stats">

            <div className="card stat">
              <h3>Total Expense</h3>
              <h2>₹{result.total}</h2>
            </div>

            <div className="card stat">
              <h3>Remaining</h3>
              <h2>₹{result.remaining}</h2>
            </div>

            <div className="card stat">
              <h3>Savings Rate</h3>
              <h2>{result.savingsRate}%</h2>
            </div>

            {/* SIMPLE BAR VISUAL */}
            <div className="card chart">
              <h3>Category Breakdown (%)</h3>

              {Object.entries(result.breakdown).map(([key, val]) => (
                <div key={key} className="bar-row">
                  <span>{key}</span>
                  <div className="bar-bg">
                    <div
                      className="bar-fill"
                      style={{ width: `${val}%` }}
                    ></div>
                  </div>
                  <span>{val}%</span>
                </div>
              ))}
            </div>

          </div>
        )}
      </div>

      {/* AI INSIGHTS */}
      {insights.length > 0 && (
        <div className="card ai">
          <h2>🤖 Smart Financial Insights</h2>
          <ul>
            {insights.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default BudgetPlanner;