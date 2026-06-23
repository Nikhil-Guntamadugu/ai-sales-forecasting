import { useState } from "react";

function AISimulation() {
  const [leads, setLeads] = useState("");
  const [rate, setRate] = useState("");
  const [result, setResult] = useState(null);

  const predict = () => {
    const prediction = leads * (rate / 100 + 0.07);
    const confidence = (Math.random() * 10 + 88).toFixed(1);

    setResult({
      sales: prediction.toFixed(0),
      confidence
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>AI Sales Predictor</h1>

      <div className="glass" style={{ maxWidth: "400px" }}>
        <input
          placeholder="Number of Leads"
          onChange={(e) => setLeads(e.target.value)}
        />

        <input
          placeholder="Conversion Rate %"
          onChange={(e) => setRate(e.target.value)}
        />

        <button onClick={predict}>Predict Sales</button>

        {result && (
          <div style={{ marginTop: "20px" }}>
            <h3>Predicted Sales: {result.sales}</h3>
            <p>Confidence Level: {result.confidence}%</p>
            <p>
              Recommendation: Increase high-performing campaign budget.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AISimulation;