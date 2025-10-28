# Project Directory Structure

```
air-monitoring-system/
│
├── README.md                       # Project overview
├── SETUP_COMPLETE.md              # Complete setup documentation
├── QUICK_START.md                 # Quick reference guide
├── .gitignore                     # Git ignore rules
├── .eslintrc.cjs                  # ESLint configuration (root)
├── .prettierrc                    # Prettier configuration (root)
├── package.json                   # Root package (lint/format scripts)
├── package-lock.json
├── node_modules/                  # Root dependencies (ESLint, Prettier)
│
└── services/
    │
    ├── frontend/                  # React + Vite Frontend
    │   ├── src/
    │   │   ├── main.tsx          # App entry point
    │   │   ├── index.css         # Tailwind directives
    │   │   └── env.d.ts          # TypeScript env types
    │   ├── index.html            # HTML template
    │   ├── vite.config.ts        # Vite configuration
    │   ├── tsconfig.json         # TypeScript config
    │   ├── tsconfig.node.json    # TS config for Vite
    │   ├── tailwind.config.js    # Tailwind configuration
    │   ├── postcss.config.js     # PostCSS configuration
    │   ├── package.json          # Frontend dependencies
    │   ├── package-lock.json
    │   ├── .env.example          # Environment template
    │   ├── .env                  # Environment variables (gitignored)
    │   ├── README.md
    │   └── node_modules/         # 249 packages
    │
    ├── backend/                   # Node.js + Express Backend
    │   ├── src/
    │   │   ├── server.ts         # Express server
    │   │   └── config.ts         # Environment loader
    │   ├── tsconfig.json         # TypeScript configuration
    │   ├── package.json          # Backend dependencies
    │   ├── package-lock.json
    │   ├── .env.example          # Environment template
    │   ├── .env                  # Environment variables (gitignored)
    │   ├── README.md
    │   └── node_modules/         # 199 packages
    │
    └── ml-service/                # Python + FastAPI ML Service
        ├── app/
        │   └── main.py           # FastAPI application
        ├── venv/                 # Python virtual environment (gitignored)
        │   ├── Scripts/
        │   ├── Lib/
        │   └── ...
        ├── requirements.txt      # Python dependencies
        ├── .env.example          # Environment template
        ├── .env                  # Environment variables (gitignored)
        ├── README.md
        └── notes.txt
```

## Key Files & Their Purpose

### Root Level
- **`.eslintrc.cjs`** - Linting rules for JavaScript/TypeScript code
- **`.prettierrc`** - Code formatting rules
- **`.gitignore`** - Files to exclude from version control

### Frontend (`services/frontend/`)
- **`src/main.tsx`** - React application entry point
- **`src/index.css`** - Global styles with Tailwind directives
- **`vite.config.ts`** - Vite bundler configuration
- **`tailwind.config.js`** - Tailwind CSS customization
- **`.env`** - Frontend environment variables (VITE_ prefix required)

### Backend (`services/backend/`)
- **`src/server.ts`** - Express server with CORS, health endpoint
- **`src/config.ts`** - Centralized config loading from .env
- **`tsconfig.json`** - TypeScript compiler options for Node.js
- **`.env`** - Backend environment variables (DB, JWT, API keys)

### ML Service (`services/ml-service/`)
- **`app/main.py`** - FastAPI app with health endpoint
- **`venv/`** - Isolated Python environment
- **`requirements.txt`** - Python package list
- **`.env`** - ML service environment variables

## File Counts
- **Root**: 7 files
- **Frontend**: 11+ files + 249 npm packages
- **Backend**: 9+ files + 199 npm packages  
- **ML Service**: 6+ files + ~40 Python packages

## Important Notes
- All `.env` files are gitignored (use `.env.example` as template)
- All `node_modules/` and `venv/` directories are gitignored
- TypeScript files are compiled to `dist/` (also gitignored)
