# A.I.R. (An Intelligent Response) - 30% Demonstration System

## Air Quality Monitoring and Prediction System for Central Luzon

This is a **functional 30% demonstration** of the A.I.R. system for your thesis proposal presentation on November 12, 2025.

---

## 🎯 What's Included in This Demo

### ✅ Backend (Node.js + Express)
- RESTful API with mock data for all 7 provinces of Central Luzon
- Real-time WebSocket support (Socket.io)
- Air quality data endpoints
- Historical data generation (24h, 7d, 30d)

### ✅ Frontend (React + TypeScript + Vite)
- **Regional Dashboard** with live AQI monitoring
- Interactive province cards with color-coded AQI gauges
- Responsive charts showing 24-hour trends
- Real-time data updates
- Professional UI with Tailwind CSS

### ✅ ML Service (Python + FastAPI)
- Prediction API endpoint
- Mock ensemble model (demonstrates concept)
- Returns 24-72 hour forecasts with confidence intervals

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** v18+ ([Download](https://nodejs.org/))
- **Python** 3.9+ ([Download](https://www.python.org/))
- **Git** (for version control)

---

## 📦 Installation & Setup

### 1. Backend Setup

```powershell
# Navigate to backend directory
cd air-monitoring-system\services\backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Start the backend server
npm run dev
```

The backend will start on **http://localhost:8080**

### 2. Frontend Setup

```powershell
# Open a NEW terminal and navigate to frontend directory
cd air-monitoring-system\services\frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Start the development server
npm run dev
```

The frontend will start on **http://localhost:5173**

### 3. ML Service Setup (Optional for demo)

```powershell
# Open a NEW terminal and navigate to ml-service directory
cd air-monitoring-system\services\ml-service

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the ML service
python -m uvicorn app.main:app --reload --port 8000
```

The ML service will start on **http://localhost:8000**

---

## 🎬 Running the Demo

1. **Start Backend** (Terminal 1):
   ```powershell
   cd air-monitoring-system\services\backend
   npm run dev
   ```

2. **Start Frontend** (Terminal 2):
   ```powershell
   cd air-monitoring-system\services\frontend
   npm run dev
   ```

3. **Open Browser**:
   - Visit **http://localhost:5173**
   - You'll see the Regional Dashboard with all 7 provinces

4. **(Optional) Start ML Service** (Terminal 3):
   ```powershell
   cd air-monitoring-system\services\ml-service
   .\venv\Scripts\activate
   python -m uvicorn app.main:app --reload --port 8000
   ```

---

## 🖥️ What to Show the Panel

### 1. **Regional Dashboard** (Main Page)
- Shows real-time AQI for all 7 Central Luzon provinces:
  - Aurora
  - Bataan
  - Bulacan
  - Nueva Ecija
  - Pampanga
  - Tarlac
  - Zambales
- Color-coded AQI gauges (Green = Good, Red = Unhealthy, etc.)
- Auto-updates every minute
- Alert banner appears if any province has hazardous AQI

### 2. **Technical Architecture**
Explain the 3-tier architecture:
- **Frontend**: React dashboard for visualization
- **Backend**: Node.js API serving mock real-time data
- **ML Service**: Python FastAPI for predictions (ensemble model)

### 3. **Key Features Demonstrated**
- ✅ Real-time air quality monitoring
- ✅ Multi-province visualization
- ✅ Responsive design (works on mobile/tablet/desktop)
- ✅ Color-coded AQI categories based on Philippine standards
- ✅ Time-series data (24-hour trends)
- ✅ RESTful API architecture
- ✅ WebSocket support for live updates

---

## 📊 API Endpoints (for Technical Demo)

### Backend (Port 8080)
- `GET /api/health` - Health check
- `GET /api/v1/dashboard/regional-overview` - All provinces data
- `GET /api/v1/locations/:id/air-quality/latest` - Latest reading for location
- `GET /api/v1/locations/:id/air-quality/historical?range=24h` - Historical data

### ML Service (Port 8000)
- `GET /health` - Health check
- `POST /predict/ensemble` - Generate predictions
- `GET /models/status` - Check model status

---

## 🎨 AQI Color Scale

| AQI Range | Category | Color | Meaning |
|-----------|----------|-------|---------|
| 0-50 | Good | 🟢 Green | Air quality is satisfactory |
| 51-100 | Moderate | 🟡 Yellow | Acceptable air quality |
| 101-150 | Unhealthy (Sensitive) | 🟠 Orange | Sensitive groups affected |
| 151-200 | Unhealthy | 🔴 Red | Health effects for everyone |
| 201-300 | Very Unhealthy | 🟣 Purple | Serious health effects |
| 301+ | Hazardous | 🔴 Maroon | Emergency conditions |

---

## 🔧 Troubleshooting

### Backend won't start
```powershell
# Make sure you're in the correct directory
cd air-monitoring-system\services\backend

# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

### Frontend shows "Cannot connect to API"
1. Make sure backend is running on port 8080
2. Check `.env` file in frontend folder:
   ```
   VITE_API_BASE_URL=http://localhost:8080/api/v1
   ```

### Port already in use
```powershell
# To find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F
```

---

## 📝 Presentation Tips

### Opening (1-2 minutes)
- Introduce the problem: Air pollution in Central Luzon
- Show the live dashboard immediately

### Demo (3-4 minutes)
1. **Point out each province card** - different AQI values, colors
2. **Scroll down** - show 7 provinces in grid layout
3. **Refresh page** - show data updates (values change slightly)
4. **Open browser DevTools** (F12) → Network tab - show API calls
5. **Mobile view** - resize browser to show responsive design

### Technical Explanation (2-3 minutes)
- **Backend**: Node.js serving real-time data via REST API
- **Frontend**: React dashboard with auto-refresh
- **ML Service**: Python predictions (show endpoint in browser: `http://localhost:8000/docs`)
- **Database**: Will use PostgreSQL with TimescaleDB (for full version)

### Future Features (1 minute)
- Interactive map with clustering
- 72-hour forecasting
- Community reporting system
- LGU dashboard for government users
- Historical trend analysis
- Alert notifications

---

## 📂 Project Structure

```
air-monitoring-system/
├── services/
│   ├── backend/          # Node.js + Express API
│   │   ├── src/
│   │   │   ├── controllers/   # Request handlers
│   │   │   ├── data/          # Mock data
│   │   │   ├── routes/        # API routes
│   │   │   ├── types/         # TypeScript types
│   │   │   └── server.ts      # Main entry point
│   │   └── package.json
│   │
│   ├── frontend/         # React + TypeScript + Vite
│   │   ├── src/
│   │   │   ├── components/    # UI components
│   │   │   ├── hooks/         # Custom React hooks
│   │   │   ├── lib/           # Utilities
│   │   │   ├── pages/         # Page components
│   │   │   ├── services/      # API services
│   │   │   └── types/         # TypeScript types
│   │   └── package.json
│   │
│   └── ml-service/       # Python + FastAPI
│       ├── app/
│       │   └── main.py        # ML API endpoints
│       └── requirements.txt
```

---

## 🎓 Technical Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **TanStack Query** - Data fetching & caching
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Lucide React** - Icons

### Backend
- **Node.js 18+** - Runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Socket.io** - Real-time communication
- **CORS** - Cross-origin requests

### ML Service
- **Python 3.9+** - Language
- **FastAPI** - Web framework
- **Pydantic** - Data validation
- **NumPy** - Numerical computing
- **Uvicorn** - ASGI server

---

## 📄 License

This project is developed for academic and research purposes.

---

## 👥 Team

**A.I.R. Development Team**
- Thesis Project for Air Quality Monitoring
- Central Luzon State University
- October 2025

---

## ✨ What's Next (Full System - 100%)

This demo represents **30% functionality**. The complete system will include:

- [ ] PostgreSQL database with TimescaleDB
- [ ] Real DENR-EMB API integration
- [ ] Complete ML models (ARIMA, SARIMA, Prophet, RF, GB)
- [ ] Interactive map with heat layers
- [ ] Province and location detail pages
- [ ] 72-hour prediction charts
- [ ] Community reporting system
- [ ] LGU authentication & dashboard
- [ ] Historical trends & analytics
- [ ] Email/SMS alerts
- [ ] Mobile application
- [ ] Deployment to cloud

---

## 📞 Need Help?

If something doesn't work during setup:
1. Make sure all terminals are running
2. Check that ports 8080, 5173, and 8000 are free
3. Verify Node.js and Python versions
4. Read the error messages carefully
5. Check the console logs in browser DevTools (F12)

**Good luck with your presentation! 🚀**
