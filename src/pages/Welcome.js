import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaBrain, FaChartLine, FaRobot } from "react-icons/fa";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">

      {/* HERO SECTION */}
      <motion.div
        className="hero-box"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="hero-title">
          AI Powered <span>Sales Forecasting</span>
        </h1>

        <p className="hero-subtitle">
          Predict smarter. Grow faster. Unlock powerful business insights
          using advanced AI simulations and intelligent analytics.
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>
        </div>
      </motion.div>

      {/* FEATURES SECTION */}
      <motion.div
        className="features-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="feature-card glass">
          <FaBrain className="feature-icon" />
          <h3>Smart AI Models</h3>
          <p>Machine learning models for accurate sales forecasting.</p>
        </div>

        <div className="feature-card glass">
          <FaChartLine className="feature-icon" />
          <h3>Advanced Insights</h3>
          <p>Interactive dashboards with powerful business analytics.</p>
        </div>

        <div className="feature-card glass">
          <FaRobot className="feature-icon" />
          <h3>AI Simulation</h3>
          <p>Test real-world business scenarios before decisions.</p>
        </div>
      </motion.div>

    </div>
  );
}

export default Welcome;