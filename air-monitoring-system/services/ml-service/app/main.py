from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
from datetime import datetime, timedelta
from typing import List
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="A.I.R. ML Service")

# CORS middleware
ALLOWED_ORIGINS = os.getenv('ALLOWED_ORIGINS', 'http://localhost:5173').split(',')
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class PredictionRequest(BaseModel):
    location_id: int
    pollutant: str = "pm25"
    horizon_hours: int = 24

class PredictionPoint(BaseModel):
    timestamp: str
    predicted_value: float
    confidence_lower: float
    confidence_upper: float

class PredictionResponse(BaseModel):
    location_id: int
    pollutant: str
    model_type: str
    predictions: List[PredictionPoint]

@app.get('/health')
def health():
    return {"status": "ok", "model_storage_path": os.getenv('MODEL_STORAGE_PATH', './models')}

@app.get("/")
def root():
    return {
        "status": "ok",
        "message": "A.I.R. ML Prediction Service",
        "version": "0.1.0-demo"
    }

@app.post("/predict/ensemble", response_model=PredictionResponse)
def generate_prediction(request: PredictionRequest):
    """
    Generate air quality predictions using ensemble model (demo version)
    This is a simplified version for the 30% demonstration
    """
    predictions = []
    
    # Mock base value based on location
    base_values = {
        1: 45, 2: 68, 3: 92, 4: 55, 5: 105, 6: 72, 7: 38
    }
    base_aqi = base_values.get(request.location_id, 50)
    
    for hour in range(1, request.horizon_hours + 1):
        timestamp = datetime.now() + timedelta(hours=hour)
        
        # Simple trend + seasonal + noise pattern
        trend = hour * 0.3
        seasonal = 10 * np.sin(hour / 6)
        noise = np.random.normal(0, 5)
        
        predicted_value = max(0, base_aqi + trend + seasonal + noise)
        confidence_range = 15
        
        predictions.append(PredictionPoint(
            timestamp=timestamp.isoformat(),
            predicted_value=round(predicted_value, 2),
            confidence_lower=round(max(0, predicted_value - confidence_range), 2),
            confidence_upper=round(min(500, predicted_value + confidence_range), 2)
        ))
    
    return PredictionResponse(
        location_id=request.location_id,
        pollutant=request.pollutant,
        model_type="ensemble",
        predictions=predictions
    )

@app.get("/models/status")
def get_models_status():
    """Return status of available models"""
    return {
        "time_series_models": ["ARIMA", "SARIMA", "Prophet"],
        "regression_models": ["Random Forest", "Gradient Boosting"],
        "ensemble": "Active",
        "last_trained": "2025-10-28T12:00:00Z",
        "note": "Demo version - simplified models"
    }

# Example: load config
DATABASE_URL = os.getenv('DATABASE_URL')
MODEL_STORAGE_PATH = os.getenv('MODEL_STORAGE_PATH', './models')

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
