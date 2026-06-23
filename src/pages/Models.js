import { useState } from "react";
import { motion } from "framer-motion";

function Models() {
  const [filter, setFilter] = useState("All");

  const [models, setModels] = useState([
    { name: "Linear Regression", accuracy: 86, status: "Active" },
    { name: "Random Forest", accuracy: 91, status: "Training" },
    { name: "XGBoost", accuracy: 94, status: "Active" },
    { name: "Neural Network", accuracy: 96, status: "Inactive" }
  ]);

  const deployModel = (selectedModel) => {
    const updatedModels = models.map((model) =>
      model.name === selectedModel.name
        ? { ...model, status: "Active" }
        : { ...model, status: "Inactive" }
    );

    setModels(updatedModels);
    alert(`${selectedModel.name} deployed successfully!`);
  };

  const filteredModels =
    filter === "All"
      ? models
      : models.filter((m) => m.status === filter);

  return (
    <div style={{ padding: "40px" }}>
      <h1>AI Models</h1>

      {/* Filter */}
      <div style={{ margin: "20px 0" }}>
        <select onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Active</option>
          <option>Training</option>
          <option>Inactive</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {filteredModels.map((model, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="glass"
            style={{ width: "250px" }}
          >
            <h3>{model.name}</h3>
            <p>Accuracy: {model.accuracy}%</p>
            <p>Status: {model.status}</p>

            {/* Accuracy Bar */}
            <div style={{ background: "#333", borderRadius: "8px" }}>
              <div
                style={{
                  width: `${model.accuracy}%`,
                  background: "linear-gradient(45deg,#00c6ff,#0072ff)",
                  padding: "5px",
                  borderRadius: "8px"
                }}
              />
            </div>

            <button
              style={{ marginTop: "10px" }}
              onClick={() => deployModel(model)}
            >
              Deploy Model
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Models;