from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import io
import base64
import json
import os
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score

app = Flask(__name__)
CORS(app)

# ==============================
# USER STORAGE CONFIG
# ==============================
USERS_FILE = "users.json"


def load_users():
    if not os.path.exists(USERS_FILE):
        return []
    with open(USERS_FILE, "r") as f:
        return json.load(f)


def save_users(users):
    with open(USERS_FILE, "w") as f:
        json.dump(users, f)


# ==============================
# REGISTER ROUTE
# ==============================
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"message": "All fields are required"}), 400

    users = load_users()

    # Check if email already exists
    for user in users:
        if user["email"] == email:
            return jsonify({"message": "Email already exists"}), 400

    users.append({
        "username": username,
        "email": email,
        "password": password
    })

    save_users(users)

    return jsonify({"message": "User registered successfully"}), 201


# ==============================
# LOGIN ROUTE
# ==============================
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Email and password required"}), 400

    users = load_users()

    for user in users:
        if user["email"] == email and user["password"] == password:
            return jsonify({
                "message": "Login successful",
                "username": user["username"],
                "email": user["email"]
            }), 200

    return jsonify({"message": "Invalid credentials"}), 401


# ==============================
# DATASET UPLOAD + ML ROUTE
# ==============================
@app.route("/upload", methods=["POST"])
def upload():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    try:
        df = pd.read_csv(file)

        # Ensure target column exists
        if "units_sold" not in df.columns:
            return jsonify({"error": "Dataset must contain 'units_sold' column"}), 400

        # Keep only numeric columns
        df = df.select_dtypes(include=[np.number])

        X = df.drop("units_sold", axis=1)
        y = df["units_sold"]

        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )

        model = RandomForestRegressor()
        model.fit(X_train, y_train)

        predictions = model.predict(X_test)

        mae = mean_absolute_error(y_test, predictions)
        r2 = r2_score(y_test, predictions)

        # Feature importance
        importance = dict(zip(X.columns, model.feature_importances_))

        # Create plot
        plt.figure()
        plt.scatter(y_test, predictions)
        plt.xlabel("Actual")
        plt.ylabel("Predicted")
        plt.title("Actual vs Predicted")

        img = io.BytesIO()
        plt.savefig(img, format="png")
        img.seek(0)

        plot_url = base64.b64encode(img.getvalue()).decode()

        plt.close()

        return jsonify({
            "mae": round(mae, 2),
            "r2_score": round(r2, 2),
            "feature_importance": importance,
            "plot": plot_url
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ==============================
# RUN APP
# ==============================
if __name__ == "__main__":
    app.run(debug=True)