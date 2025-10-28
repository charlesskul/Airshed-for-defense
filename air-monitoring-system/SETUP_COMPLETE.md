# A.I.R. Project Setup Complete! ✅

## Phase 0 - Project Setup & Environment Configuration

All services are now running successfully!

---

## 🚀 Running Services

### Frontend (React + Vite + Tailwind)
- **URL:** http://localhost:5173/
- **Status:** ✅ Running
- **Tech:** React 18, TypeScript, Vite, Tailwind CSS
- **Directory:** `services/frontend`

### Backend (Node.js + Express + TypeScript)
- **URL:** http://localhost:8080/
- **Health Check:** http://localhost:8080/api/health
- **Status:** ✅ Running
- **Tech:** Express, Socket.io, TypeScript
- **Directory:** `services/backend`

### ML Service (Python + FastAPI)
- **URL:** http://127.0.0.1:8000
- **Health Check:** http://127.0.0.1:8000/health
- **Docs:** http://127.0.0.1:8000/docs (Swagger UI)
- **Status:** ✅ Running
- **Tech:** FastAPI, Scikit-learn, Prophet, Pandas
- **Directory:** `services/ml-service`

---

## 📁 Project Structure

```
air-monitoring-system/
├── README.md
├── .gitignore
├── package.json (root - for linting/formatting)
├── .eslintrc.cjs
├── .prettierrc
├── node_modules/
│
├── services/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── main.tsx
│   │   │   ├── index.css (Tailwind directives)
│   │   │   └── env.d.ts (TypeScript env types)
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.js
│   │   ├── postcss.config.js
│   │   ├── package.json
│   │   ├── .env.example
│   │   ├── .env (created from .env.example)
│   │   └── node_modules/
│   │
│   ├── backend/
│   │   ├── src/
│   │   │   ├── server.ts
│   │   │   └── config.ts (env loading)
│   │   ├── tsconfig.json
│   │   ├── package.json
│   │   ├── .env.example
│   │   ├── .env (created from .env.example)
│   │   └── node_modules/
│   │
│   └── ml-service/
│       ├── app/
│       │   └── main.py
│       ├── venv/ (Python virtual environment)
│       ├── requirements.txt
│       ├── .env.example
│       └── .env (created from .env.example)
```

---

## 🔧 How to Stop/Restart Services

### Stop All Services
Press `Ctrl+C` in each terminal running a service.

### Restart Individual Services

#### Frontend
```powershell
cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system\services\frontend'
npm run dev
```

#### Backend
```powershell
cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system\services\backend'
npm run dev
```

#### ML Service
```powershell
cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system\services\ml-service'
.\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --port 8000
```

---

## 🛠️ Development Commands

### Root Level (Linting & Formatting)
```powershell
cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system'

# Lint frontend and backend
npm run lint

# Format code
npm run format
```

### Frontend
```powershell
cd services/frontend

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Backend
```powershell
cd services/backend

# Install dependencies
npm install

# Start dev server (with hot reload)
npm run dev

# Build TypeScript
npm run build

# Run production build
npm start
```

### ML Service
```powershell
cd services/ml-service

# Create virtual environment (first time only)
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Start dev server (with hot reload)
uvicorn app.main:app --reload --port 8000

# Start production server
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

---

## 🌍 Environment Variables

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_APP_TITLE=A.I.R. Monitoring System
```

### Backend (.env)
```env
PORT=8080
CORS_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://user:password@host:5432/air_monitoring_db
JWT_SECRET=your_jwt_secret_here_change_me
JWT_EXPIRES_IN=90d
DENR_API_KEY=your_denr_api_key_here
DENR_API_BASE_URL=https://denr-emb-api.example.com
```

### ML Service (.env)
```env
DATABASE_URL=postgresql://user:password@host:5432/air_monitoring_db
MODEL_STORAGE_PATH=./models
ALLOWED_ORIGINS=http://localhost:5173
```

---

## ✅ What Was Installed

### Root
- ESLint + Prettier + TypeScript plugins
- React linting plugins

### Frontend (249 packages)
- React 18.2 + React DOM
- Vite 4
- TypeScript
- Tailwind CSS + PostCSS + Autoprefixer
- React Router DOM
- TanStack React Query
- Socket.io Client
- Leaflet (maps)
- Recharts (charts)
- date-fns
- lucide-react (icons)
- clsx, tailwind-merge, class-variance-authority

### Backend (199 packages)
- Express
- TypeScript + ts-node-dev
- dotenv
- CORS
- Socket.io
- pg (PostgreSQL client)
- node-cron
- jsonwebtoken
- bcryptjs

### ML Service (Python packages)
- FastAPI
- Uvicorn with standard extras
- Scikit-learn 1.7.2
- Pandas 2.3.3
- NumPy 2.3.4
- Statsmodels 0.14.5
- Prophet 1.2.1 ✅ (successfully installed on Windows!)
- Joblib
- python-dotenv

---

## 🎯 Next Steps (Phase 1)

Now that your development environment is set up, here are the recommended next steps:

### 1. Database Setup
- Install PostgreSQL with TimescaleDB extension
- Create the `air_monitoring_db` database
- Update `DATABASE_URL` in both backend and ML service `.env` files

### 2. API Integration
- Obtain DENR-EMB API key
- Update `DENR_API_KEY` and `DENR_API_BASE_URL` in backend `.env`

### 3. Security
- Generate a strong `JWT_SECRET` (use a password generator)
- Update it in backend `.env`

### 4. Start Development
According to your development guide, you should proceed with:
- **Phase 1:** Database Schema & Models
- **Phase 2:** Backend API Development
- **Phase 3:** Frontend UI Components
- **Phase 4:** ML Model Development
- **Phase 5:** Integration & Testing

---

## 📝 Important Notes

1. **Prophet Installation:** Successfully installed on Windows! This can sometimes be tricky.

2. **Security Warnings:** 
   - Frontend has 3 vulnerabilities (1 low, 2 moderate) - run `npm audit` to see details
   - Consider running `npm audit fix` when ready

3. **Python Version:** Using Python 3.12

4. **Node Version:** Make sure you're using Node.js v18+

5. **Git:** Don't forget to initialize git and make your first commit:
   ```powershell
   cd 'c:\Users\Administrator\Documents\Airshed-for-defense\air-monitoring-system'
   git init
   git add .
   git commit -m "Initial project setup - Phase 0 complete"
   ```

---

## 🐛 Troubleshooting

### Frontend won't start
- Check if port 5173 is already in use
- Delete `node_modules` and run `npm install` again

### Backend won't start
- Check if port 8080 is already in use
- Verify `.env` file exists and is properly formatted
- Check TypeScript compilation errors

### ML Service won't start
- Ensure virtual environment is activated
- Verify all Python packages installed successfully
- Check if port 8000 is already in use

### Database Connection Errors
- Make sure PostgreSQL is running
- Verify `DATABASE_URL` is correct in `.env` files
- Check firewall settings

---

## 📚 Documentation Links

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Express.js](https://expressjs.com/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Prophet](https://facebook.github.io/prophet/)
- [Scikit-learn](https://scikit-learn.org/)

---

**Congratulations! Phase 0 is complete. Happy coding! 🎉**
