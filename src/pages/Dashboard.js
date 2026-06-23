import React, { useEffect, useState } from "react";
import "../App.css";

function Dashboard() {

  // ===== Animated Counter Logic =====
  const [sales, setSales] = useState(0);
  const [predictions, setPredictions] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  useEffect(() => {
    let s = 0, p = 0, a = 0;

    const interval = setInterval(() => {
      if (s < 25000) {
        s += 500;
        setSales(s);
      }
      if (p < 120) {
        p += 3;
        setPredictions(p);
      }
      if (a < 94) {
        a += 2;
        setAccuracy(a);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // ===== Chart Data =====
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const salesData = [60, 80, 45, 100, 75, 90];

  return (
    <div className="dashboard-page">

      <h1 className="page-title">📊 AI Sales Dashboard</h1>

      {/* ================= STAT CARDS ================= */}
      <div className="card-container">

        <div className="glass stat-card">
          <h3>Total Sales</h3>
          <p className="stat-number">${sales}</p>
        </div>

        <div className="glass stat-card">
          <h3>Predictions</h3>
          <p className="stat-number">{predictions}</p>
        </div>

        <div className="glass stat-card">
          <h3>Model Accuracy</h3>
          <p className="stat-number">{accuracy}%</p>
        </div>

      </div>

      {/* ================= BAR CHART ================= */}
      <div className="glass chart-box">
        <h3>Monthly Sales Trend</h3>

        <div className="bar-chart">
          {salesData.map((value, index) => (
            <div key={index} className="bar-wrapper">

              <div 
                className="bar"
                style={{ height: value + "%" }}
              >
                <span className="bar-label">{value}%</span>
              </div>

              <p className="month-label">{months[index]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= PROGRESS SECTION ================= */}
      <div className="glass progress-box">
        <h3>AI Training Progress</h3>

        <div className="progress-item">
          <span>Data Processing</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "85%" }}></div>
          </div>
        </div>

        <div className="progress-item">
          <span>Model Training</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "70%" }}></div>
          </div>
        </div>

        <div className="progress-item">
          <span>Evaluation</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "60%" }}></div>
          </div>
        </div>

      </div>

      {/* ================= RECENT ACTIVITY ================= */}
      <div className="glass activity-box">
        <h3>Recent Activities</h3>
        <ul>
          <li>✔ New dataset uploaded</li>
          <li>✔ Model retrained successfully</li>
          <li>✔ Prediction generated</li>
          <li>✔ Accuracy improved to 94%</li>
        </ul>
      </div>

    </div>
  );
}

export default Dashboard;