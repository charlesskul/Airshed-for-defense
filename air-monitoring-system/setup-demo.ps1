# A.I.R. Demo System - Quick Start Script
# Run this in PowerShell

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " A.I.R. Monitoring System - Demo Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js 18+" -ForegroundColor Red
    exit 1
}

# Check Python
Write-Host "Checking Python..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version
    Write-Host "✓ Python installed: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Python not found. Please install Python 3.9+" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Installing Dependencies..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Backend setup
Write-Host "[1/3] Setting up Backend..." -ForegroundColor Yellow
Set-Location services\backend

if (-not (Test-Path "node_modules")) {
    npm install
} else {
    Write-Host "✓ Backend dependencies already installed" -ForegroundColor Green
}

if (-not (Test-Path ".env")) {
    Copy-Item .env.example .env
    Write-Host "✓ Created .env file" -ForegroundColor Green
}

# Frontend setup
Write-Host ""
Write-Host "[2/3] Setting up Frontend..." -ForegroundColor Yellow
Set-Location ..\frontend

if (-not (Test-Path "node_modules")) {
    npm install
} else {
    Write-Host "✓ Frontend dependencies already installed" -ForegroundColor Green
}

if (-not (Test-Path ".env")) {
    Copy-Item .env.example .env
    Write-Host "✓ Created .env file" -ForegroundColor Green
}

# ML Service setup
Write-Host ""
Write-Host "[3/3] Setting up ML Service..." -ForegroundColor Yellow
Set-Location ..\ml-service

if (-not (Test-Path "venv")) {
    python -m venv venv
    Write-Host "✓ Created virtual environment" -ForegroundColor Green
}

.\venv\Scripts\Activate.ps1
pip install -r requirements.txt --quiet
Write-Host "✓ Installed Python dependencies" -ForegroundColor Green

Set-Location ..\..\..

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the demo, open 2 separate terminals:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Terminal 1 - Backend:" -ForegroundColor Cyan
Write-Host "  cd air-monitoring-system\services\backend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Terminal 2 - Frontend:" -ForegroundColor Cyan
Write-Host "  cd air-monitoring-system\services\frontend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "(Optional) Terminal 3 - ML Service:" -ForegroundColor Cyan
Write-Host "  cd air-monitoring-system\services\ml-service" -ForegroundColor White
Write-Host "  .\venv\Scripts\Activate.ps1" -ForegroundColor White
Write-Host "  python -m uvicorn app.main:app --reload --port 8000" -ForegroundColor White
Write-Host ""
Write-Host "Then open: http://localhost:5173" -ForegroundColor Green
Write-Host ""
