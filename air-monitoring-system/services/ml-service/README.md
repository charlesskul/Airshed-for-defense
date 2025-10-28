ML Service

Steps to set up locally:

1. Create a virtual environment: `python -m venv venv`
2. Activate it:
   - Windows PowerShell: `venv\\Scripts\\Activate.ps1`
3. Install requirements: `pip install -r requirements.txt`
4. Run the app: `uvicorn app.main:app --reload --port 8000`

Place trained models under the `MODEL_STORAGE_PATH` configured in `.env`.
