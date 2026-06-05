import React, { useState } from "react";
import "./chatbot.css";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "Hello! I'm Finova AI. Ask me about budgeting, taxes, savings, or expenses."
    }
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    const userMsg = message;

    let reply =
      "I'm still learning. Try asking about budgeting, tax filing, or savings.";

    const lower = userMsg.toLowerCase();

    if (lower.includes("save money")) {
      reply =
        "Track your expenses regularly, reduce unnecessary shopping, and aim to save at least 20% of your income.";
    }

    if (lower.includes("itr")) {
      reply =
        "ITR stands for Income Tax Return. Filing it helps report income and claim eligible deductions.";
    }

    if (lower.includes("80c")) {
      reply =
        "Section 80C allows tax deductions up to ₹1.5 lakh through investments like PPF, ELSS, and LIC.";
    }

    if (lower.includes("budget")) {
      reply =
        "A good starting point is the 50-30-20 rule: 50% Needs, 30% Wants, 20% Savings.";
    }

    if (lower.includes("expense")) {
      reply =
        "Monitor your spending categories regularly. Food, travel and shopping are often the biggest areas where savings are possible.";
    }

    setChat([
      ...chat,
      { sender: "user", text: userMsg },
      { sender: "bot", text: reply }
    ]);

    setMessage("");
  };

  return (
    <div className="chat-container">

      <h1>🤖 Finova AI Assistant</h1>

      <div className="chat-box">
        {chat.map((msg, index) => (
          <div
            key={index}
            className={
              msg.sender === "user"
                ? "user-message"
                : "bot-message"
            }
          >
            {msg.text}
          </div>
        ))}
      </div>
      <button onClick={() => setMessage("How can I save money?")}>
  Save Money
</button>

<button onClick={() => setMessage("Explain ITR")}>
  ITR Help
</button>

<button onClick={() => setMessage("Budget Tips")}>
  Budget Tips
</button>

      <div className="input-area">
        <input
          type="text"
          placeholder="Ask a finance question..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={handleSend}>
          Send
        </button>
      </div>

    </div>
  );
}

export default Chatbot;