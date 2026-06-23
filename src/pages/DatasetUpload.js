import React, { useState } from "react";
import jsPDF from "jspdf";
import "../App.css";

function DatasetUpload() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelType, setModelType] = useState("forest");

  const handleFile = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setUploaded(false);
      setProgress(0);
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("model", modelType);

    try {
      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Upload failed");
        setLoading(false);
        return;
      }

      setResult(data);
      setUploaded(true);
      setProgress(100);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading dataset!");
    }

    setLoading(false);
  };

  const getAccuracyColor = () => {
    if (!result) return "white";
    if (result.r2_score > 0.8) return "green";
    if (result.r2_score > 0.5) return "orange";
    return "red";
  };

  const downloadReport = () => {
    const doc = new jsPDF();
    doc.text("AI Sales Prediction Report", 20, 20);
    doc.text(`MAE: ${result.mae}`, 20, 40);
    doc.text(`R2 Score: ${result.r2_score}`, 20, 50);
    doc.save("AI_Sales_Report.pdf");
  };

  return (
    <div className="page-container">
      <h1>📂 Dataset Upload & ML Analysis</h1>

      <div className="glass upload-box">
        <input type="file" onChange={handleFile} />

        {file && (
          <div className="file-info">
            <p><strong>Name:</strong> {file.name}</p>
            <p><strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB</p>

            <div style={{ marginBottom: "10px" }}>
              <label><strong>Select Model:</strong></label>
              <select
                value={modelType}
                onChange={(e) => setModelType(e.target.value)}
                style={{ marginLeft: "10px" }}
              >
                <option value="forest">Random Forest</option>
                <option value="linear">Linear Regression</option>
                <option value="tree">Decision Tree</option>
              </select>
            </div>

            <button onClick={handleUpload} disabled={loading}>
              {loading ? "Processing..." : "Upload & Analyze"}
            </button>
          </div>
        )}

        {progress > 0 && (
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: progress + "%" }}
            ></div>
          </div>
        )}

        {uploaded && <p className="success-text">✅ Analysis Complete!</p>}
      </div>

      {result && (
        <div className="glass results-box">
          <h2>📁 Dataset Summary</h2>
          <p><strong>Rows:</strong> {result.summary?.rows}</p>
          <p><strong>Columns:</strong> {result.summary?.columns}</p>
          <p><strong>Missing Values:</strong> {result.summary?.missing_values}</p>
          <hr />

          <h2>📊 Model Performance</h2>
          <p><strong>MAE:</strong> {result.mae}</p>
          <p>
            <strong>R² Score:</strong>
            <span style={{ color: getAccuracyColor(), marginLeft: "5px" }}>
              {result.r2_score}
            </span>
          </p>

          <h3>🔥 Feature Importance</h3>
          <div className="feature-list">
            {result.feature_importance &&
              Object.entries(result.feature_importance).map(([key, value]) => (
                <div key={key} className="feature-item">
                  <span>{key}</span>
                  <span>{value.toFixed(4)}</span>
                </div>
              ))}
          </div>

          <h3>📈 Prediction Chart</h3>
          <img
            src={`data:image/png;base64,${result.plot}`}
            alt="Prediction Plot"
            className="result-chart"
          />

          <button onClick={downloadReport} style={{ marginTop: "20px" }}>
            Download Report
          </button>
        </div>
      )}
    </div>
  );
}

export default DatasetUpload;