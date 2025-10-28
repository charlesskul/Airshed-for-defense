from fastapi import FastAPI
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="A.I.R. ML Service")

@app.get('/health')
def health():
    return {"status": "ok", "model_storage_path": os.getenv('MODEL_STORAGE_PATH', './models')}

# Example: load config
DATABASE_URL = os.getenv('DATABASE_URL')
MODEL_STORAGE_PATH = os.getenv('MODEL_STORAGE_PATH', './models')
ALLOWED_ORIGINS = os.getenv('ALLOWED_ORIGINS', 'http://localhost:5173')
