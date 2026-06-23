import React, { useState } from "react";
import "../App.css";

function Simulations() {

  const [budget, setBudget] = useState(5000);
  const [season, setSeason] = useState("Summer");
  const [result, setResult] = useState(null);

  const runSimulation = () => {
    const prediction = (budget * (season === "Summer" ? 1.2 : 0.9)).toFixed(0);
    setResult(prediction);
  };

  return (
    <div className="page-container">

      <h1>🧪 AI Sales Simulation</h1>

      <div className="glass simulation-box">

        <label>Marketing Budget: ${budget}</label>
        <input 
          type="range"
          min="1000"
          max="20000"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />

        <label>Season</label>
        <select onChange={(e) => setSeason(e.target.value)}>
          <option>Summer</option>
          <option>Winter</option>
        </select>

        <button onClick={runSimulation}>Run Simulation</button>

        {result && (
          <div className="result-box">
            <h2>Predicted Sales</h2>
            <p>${result}</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Simulations;