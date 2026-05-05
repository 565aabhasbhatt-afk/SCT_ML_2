from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

# Load model + scaler
model = joblib.load("kmeans_model.pkl")
scaler = joblib.load("scaler.pkl")

app = FastAPI()

# -------------------------
# CORS (Frontend connection)
# -------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# INPUT SCHEMA
# -------------------------
class CustomerInput(BaseModel):
    age: float
    annual_income: float
    spending_score: float
    gender: str = None  # optional (not used in model)

# -------------------------
# PREDICT ENDPOINT
# -------------------------
@app.post("/predict")
def predict_cluster(data: CustomerInput):

    # Convert input into model format
    input_data = np.array([[data.age, data.annual_income, data.spending_score]])

    # Scale input
    scaled_input = scaler.transform(input_data)

    # Predict cluster
    cluster = model.predict(scaled_input)[0]

    # -------------------------
    # Cluster interpretation
    # -------------------------
    cluster_map = {
        0: "Careful Customers (Low income, Low spending)",
        1: "Standard Customers",
        2: "Target Customers (High income, High spending)",
        3: "Low Income - High Spending (Impulsive buyers)",
        4: "High Income - Low Spending (Potential customers)"
    }

    return {
        "cluster": int(cluster),
        "segment": cluster_map.get(cluster, "Unknown"),
        "message": "Prediction successful"
    }

# -------------------------
# HEALTH CHECK
# -------------------------
@app.get("/")
def home():
    return {"status": "Model API is running 🚀"}