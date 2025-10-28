# Quick Start Guide - A.I.R. Monitoring System

## ✅ All Services Are Running!

### Access Your Services:

1. **Frontend (React App)**
   - Open your browser: http://localhost:5173/
   - You should see "A.I.R. Monitoring System — Frontend placeholder"

2. **Backend API**
   - Health Check: http://localhost:8080/api/health
   - Should return: `{"status":"ok","env":"development"}`

3. **ML Service (FastAPI)**
   - Health Check: http://127.0.0.1:8000/health
   - Interactive Docs: http://127.0.0.1:8000/docs
   - Should return: `{"status":"ok","model_storage_path":"./models"}`

---

## 📊 What's Running Right Now

```
✓ Frontend (Vite)  → Port 5173
✓ Backend (Express) → Port 8080  
✓ ML Service (FastAPI) → Port 8000
```

All three dev servers have hot-reload enabled, so any code changes will automatically refresh!

---

## 🎯 Next Development Tasks

Based on your thesis guide, here's what to work on next:

### Immediate (Today/Tomorrow):
1. **Set up PostgreSQL Database**
   - Install PostgreSQL with TimescaleDB
   - Create database: `air_monitoring_db`
   - Update `DATABASE_URL` in both `.env` files

2. **Test API Endpoints**
   - Visit backend health: http://localhost:8080/api/health
   - Visit ML health: http://127.0.0.1:8000/health
   - Check FastAPI docs: http://127.0.0.1:8000/docs

### This Week:
3. **Phase 1: Database Schema** (from your guide)
   - Design tables for air quality readings
   - Set up TimescaleDB hypertables
   - Create migration scripts

4. **Phase 2: Backend Development**
   - Implement DENR-EMB API integration
   - Build REST endpoints for air quality data
   - Set up Socket.io for real-time updates

### Coming Soon:
5. **Phase 3: Frontend UI** 
6. **Phase 4: ML Models**
7. **Phase 5: Integration & Testing**

---

## 🔍 How to Verify Everything Works

### Test Backend
```powershell
# In PowerShell or browser
curl http://localhost:8080/api/health
```
Expected: `{"status":"ok","env":"development"}`

### Test ML Service
```powershell
# In PowerShell or browser
curl http://127.0.0.1:8000/health
```
Expected: `{"status":"ok","model_storage_path":"./models"}`

### Test Frontend
Just open http://localhost:5173/ in your browser!

---

## 📝 Common Commands You'll Use

### Start All Services (if you close terminals)

**Terminal 1 - Frontend:**
```powershell
cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system\services\frontend'
npm run dev
```

**Terminal 2 - Backend:**
```powershell
cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system\services\backend'
npm run dev
```

**Terminal 3 - ML Service:**
```powershell
cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system\services\ml-service'
.\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --port 8000
```

### Stop Services
Press `Ctrl + C` in each terminal

---

## 🚨 Troubleshooting

**Port Already in Use?**
- Frontend on 5173? Change in `vite.config.ts`
- Backend on 8080? Change `PORT` in `.env`
- ML on 8000? Change `--port` parameter

**Module Not Found?**
```powershell
# Frontend or Backend
npm install

# ML Service
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

**Python venv not activating?**
```powershell
# Try this first
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
# Then activate
.\venv\Scripts\Activate.ps1
```

---

## 📚 File Structure Quick Reference

```
air-monitoring-system/
├── services/
│   ├── frontend/     ← React + Vite (Port 5173)
│   ├── backend/      ← Express + TypeScript (Port 8080)
│   └── ml-service/   ← FastAPI + Prophet (Port 8000)
├── SETUP_COMPLETE.md ← Full documentation
└── QUICK_START.md    ← This file
```

---

## 💡 Pro Tips

1. **Keep all 3 terminals open** while developing
2. **Changes auto-reload** - no need to restart servers
3. **Check browser console** for frontend errors
4. **Check terminal output** for backend/ML errors
5. **Use FastAPI docs** at http://127.0.0.1:8000/docs to test ML endpoints

---

## 🎓 Your Thesis Progress

- ✅ Phase 0: Project Setup COMPLETE
- ⏳ Phase 1: Database Schema (Next)
- ⏳ Phase 2: Backend API
- ⏳ Phase 3: Frontend UI
- ⏳ Phase 4: ML Models
- ⏳ Phase 5: Integration

---

**You're all set! Start coding! 🚀**

For detailed docs, see: `SETUP_COMPLETE.md`
