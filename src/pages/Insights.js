import { useState } from "react";

function Insights() {
  const [growth, setGrowth] = useState(22);
  const [customers, setCustomers] = useState(480);
  const [retention] = useState(87);
  const [forecastAccuracy] = useState(96);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Sales Insights</h1>

      <div style={{ display: "flex", gap: "30px", marginTop: "30px", flexWrap: "wrap" }}>
        
        <div className="glass">
          <h3>Monthly Growth</h3>
          <h2>{growth}%</h2>
          <p>
            Sales have increased steadily compared to last month,
            indicating strong market demand and effective campaigns.
          </p>
        </div>

        <div className="glass">
          <h3>New Customers</h3>
          <h2>{customers}</h2>
          <p>
            Customer acquisition has improved due to optimized
            targeting and seasonal promotions.
          </p>
        </div>

        <div className="glass">
          <h3>Customer Retention</h3>
          <h2>{retention}%</h2>
          <p>
            High retention shows strong customer satisfaction
            and brand loyalty.
          </p>
        </div>

        <div className="glass">
          <h3>Forecast Accuracy</h3>
          <h2>{forecastAccuracy}%</h2>
          <p>
            AI model predictions remain highly reliable,
            supporting strategic decision-making.
          </p>
        </div>

      </div>

      <div className="glass" style={{ marginTop: "40px" }}>
        <h3>AI Recommendation</h3>
        <p>
          Based on predictive analytics and current performance trends:
        </p>
        <ul>
          <li>Increase marketing spend in high-performing regions.</li>
          <li>Optimize pricing strategy to improve retention.</li>
          <li>Focus inventory planning on fast-moving products.</li>
          <li>Leverage AI-driven forecasting for upcoming seasonal demand.</li>
        </ul>
      </div>

      <div className="glass" style={{ marginTop: "30px" }}>
        <h3>Business Impact</h3>
        <p>
          The AI Sales Prediction system enables proactive decision-making,
          reduces uncertainty in forecasting, and improves revenue planning.
          By leveraging machine learning insights, businesses can allocate
          resources more efficiently and maximize profitability.
        </p>
      </div>
    </div>
  );
}

export default Insights;