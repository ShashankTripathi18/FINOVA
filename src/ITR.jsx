import { useState } from "react";
import "./itr.css";

function ITR() {
  const [income, setIncome] = useState("");
  const [tax, setTax] = useState(0);

  // 💰 Live Tax Logic (India simplified slab)
  const calculateTax = (value) => {
    let i = Number(value);

    let t = 0;

    if (i <= 250000) t = 0;
    else if (i <= 500000) t = (i - 250000) * 0.05;
    else if (i <= 1000000)
      t = 12500 + (i - 500000) * 0.2;
    else
      t = 112500 + (i - 1000000) * 0.3;

    setTax(Math.round(t));
  };

  return (
    <div className="itr-container">
      
      {/* Header */}
      <div className="itr-header">
        <h1>Income Tax Return (ITR) Filing</h1>
        <p>Smart tax estimation powered by Finova</p>
      </div>

      {/* Main Card */}
      <div className="itr-card">

        <div className="input-section">
          <label>Annual Income (₹)</label>
          <input
            type="number"
            placeholder="Enter your total income"
            value={income}
            onChange={(e) => {
              setIncome(e.target.value);
              calculateTax(e.target.value);
            }}
          />
        </div>

        {/* Live Result */}
        <div className="result-box">
          <div className="result-item">
            <h3>Estimated Tax</h3>
            <h2>₹ {tax}</h2>
          </div>

          <div className="result-item">
            <h3>Monthly Tax Burden</h3>
            <h2>₹ {Math.round(tax / 12)}</h2>
          </div>
        </div>

        {/* Info Box */}
        <div className="info-box">
          <h3>💡 Smart Insight</h3>
          <p>
            You can reduce tax by investing in 80C instruments like PPF, ELSS, LIC.
          </p>
        </div>

      </div>
    </div>
  );
}

export default ITR;