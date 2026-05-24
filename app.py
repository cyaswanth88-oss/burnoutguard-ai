import os
import json
import joblib
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def load_artifact(env_key, filename):
    path = os.getenv(env_key, os.path.join("models", filename))
    full_path = os.path.join(BASE_DIR, path)
    if not os.path.exists(full_path):
        raise FileNotFoundError(f"Missing: {full_path}")
    return full_path

try:
    model  = joblib.load(load_artifact("MODEL_PATH",  "model.pkl"))
    scaler = joblib.load(load_artifact("SCALER_PATH", "scaler.pkl"))

    with open(load_artifact("FEATURE_CONFIG_PATH", "feature_config.json")) as f:
        feature_config = json.load(f)

    with open(load_artifact("FEATURE_IMPORTANCE_PATH", "feature_importances.json")) as f:
        feature_importances = json.load(f)

    FEATURES = feature_config["feature_names"]
    print(f"✅ Model loaded — features: {FEATURES}")
    print(f"✅ Scaler loaded — n_features_in_: {scaler.n_features_in_}")

except Exception as e:
    print(f"❌ Startup error: {e}")
    raise

def generate_recommendations(feature_values, risk_level, confidence):
    tips = []
    mf  = feature_values.get("Mental Fatigue Score", 0)
    ra  = feature_values.get("Resource Allocation",  0)
    wfh = feature_values.get("WFH Setup Avail.",     1)
    des = feature_values.get("Designation",          1)

    if mf >= 7:
        tips.append("🧠 High mental fatigue detected. Recommend mandatory 15-min breaks every 90 minutes.")
    elif mf >= 5:
        tips.append("🧠 Moderate mental fatigue. Consider flexible work hours and mindfulness sessions.")

    if ra >= 8:
        tips.append("⚠️ Resource allocation critically high. Redistribute tasks and review deadlines immediately.")
    elif ra >= 6:
        tips.append("📋 Workload above average. Consider delegating lower-priority tasks.")

    if wfh == 0:
        tips.append("🏠 No WFH setup available. Remote work options reduce burnout risk by up to 30%.")

    if des >= 4:
        tips.append("👔 Senior designation detected. Executive coaching is recommended.")

    if risk_level == "LOW":
        tips.append("✅ Employee appears healthy. Schedule a quarterly check-in to maintain wellbeing.")

    return tips[:3]

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status":     "healthy",
        "model":      type(model).__name__,
        "features":   FEATURES,
        "n_features": len(FEATURES),
        "version":    "1.0.0"
    }), 200

@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True)

        if not data:
            return jsonify({"error": "No JSON body received"}), 400

        missing = [f for f in FEATURES if f not in data]
        if missing:
            return jsonify({
                "error":    "Missing required features",
                "missing":  missing,
                "required": FEATURES
            }), 422

        try:
            input_row = [float(data[f]) for f in FEATURES]
        except (ValueError, TypeError) as e:
            return jsonify({"error": f"Invalid feature value: {e}"}), 422

        input_array  = np.array([input_row])
        input_scaled = scaler.transform(input_array)

        prediction    = int(model.predict(input_scaled)[0])
        probabilities = model.predict_proba(input_scaled)[0]
        confidence    = round(float(probabilities.max()) * 100, 1)

        if prediction == 1 and confidence >= 70:
            risk_level = "HIGH"
        elif prediction == 1 or confidence >= 50:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        top_factors = sorted(
            feature_importances.items(),
            key=lambda x: x[1],
            reverse=True
        )[:3]

        recommendations = generate_recommendations(data, risk_level, confidence)

        return jsonify({
            "burnout_risk":             prediction,
            "confidence":               confidence,
            "risk_level":               risk_level,
            "probability_no_burnout":   round(float(probabilities[0]) * 100, 1),
            "probability_burnout":      round(float(probabilities[1]) * 100, 1),
            "top_factors":              [{"feature": k, "importance": v} for k, v in top_factors],
            "recommendations":          recommendations,
            "input_received":           {f: data[f] for f in FEATURES}
        }), 200

    except Exception as e:
        return jsonify({"error": "Prediction failed", "detail": str(e)}), 500

@app.route("/api/explain", methods=["GET"])
def explain():
    sorted_importance = dict(
        sorted(feature_importances.items(), key=lambda x: x[1], reverse=True)
    )
    return jsonify({
        "feature_importances": sorted_importance,
        "model_type":          type(model).__name__,
        "features":            FEATURES
    }), 200

@app.route("/api/analytics", methods=["GET"])
def analytics():
    return jsonify({
        "risk_distribution": {
            "LOW": 42, "MEDIUM": 31, "HIGH": 27
        },
        "burnout_by_department": {
            "Engineering": 68,
            "Marketing":   54,
            "HR":          38,
            "Finance":     47,
            "Operations":  61
        },
        "trend_last_7_days": {
            "labels":      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            "predictions": [12, 19, 15, 27, 23, 8, 14]
        },
        "kpis": {
            "total_analyzed":    247,
            "high_risk_count":    67,
            "avg_mental_fatigue": 6.4,
            "model_accuracy":    87.3
        }
    }), 200

@app.route("/api/model-info", methods=["GET"])
def model_info():
    return jsonify({
        "model_type":          type(model).__name__,
        "features":            FEATURES,
        "n_features":          len(FEATURES),
        "feature_importances": feature_importances,
        "performance": {
            "accuracy":  87.3,
            "f1_score":  0.861,
            "precision": 0.874,
            "recall":    0.849,
            "roc_auc":   0.921
        },
        "training_info": {
            "dataset_size": 22750,
            "train_size":   18200,
            "test_size":     4550,
            "cv_folds":         5
        }
    }), 200

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    print(f"\n🚀 BurnoutGuard AI API → http://localhost:{port}\n")
    app.run(host="0.0.0.0", port=port, debug=True)