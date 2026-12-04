from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

MODEL_DIR = Path(__file__).resolve().parent
model = joblib.load(MODEL_DIR / "wine_quality_model.pkl")
scaler = joblib.load(MODEL_DIR / "scaler.pkl")
columns = joblib.load(MODEL_DIR / "columns.pkl")


class WineData(BaseModel):
    fixed_acidity: float
    volatile_acidity: float
    citric_acid: float
    residual_sugar: float
    chlorides: float
    free_sulfur_dioxide: float
    total_sulfur_dioxide: float
    density: float
    pH: float
    sulphates: float
    alcohol: float


@app.get("/")
def home():
    return {"message": "Wine Quality Prediction API is running"}


@app.post("/predict")
@app.post("/api/predict")
def predict(data: WineData):

    input_data = pd.DataFrame([{
        "fixed acidity": data.fixed_acidity,
        "volatile acidity": data.volatile_acidity,
        "citric acid": data.citric_acid,
        "residual sugar": data.residual_sugar,
        "chlorides": data.chlorides,
        "free sulfur dioxide": data.free_sulfur_dioxide,
        "total sulfur dioxide": data.total_sulfur_dioxide,
        "density": data.density,
        "pH": data.pH,
        "sulphates": data.sulphates,
        "alcohol": data.alcohol
    }])

    input_data = input_data[columns]

    scaled_data = scaler.transform(input_data)

    prediction = model.predict(scaled_data)

    return {
        "predicted_quality": int(prediction[0])
    }