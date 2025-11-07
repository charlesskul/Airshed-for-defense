# Start Backend
Write-Host "🚀 Starting A.I.R. Backend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\air-monitoring-system\services\backend'; npm run dev"

# Wait a moment for backend to initialize
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "🎨 Starting A.I.R. Frontend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\air-monitoring-system\services\frontend'; npm run dev"

# Wait for frontend to start
Start-Sleep -Seconds 5

# Open browser
Write-Host "🌐 Opening browser..." -ForegroundColor Green
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "✅ A.I.R. System is starting!" -ForegroundColor Green
Write-Host "📊 Dashboard will open automatically" -ForegroundColor Yellow
Write-Host ""
Write-Host "Two PowerShell windows will open:" -ForegroundColor Cyan
Write-Host "  1. Backend (port 8080)" -ForegroundColor White
Write-Host "  2. Frontend (port 5173)" -ForegroundColor White
Write-Host ""
Write-Host "Keep both windows open during presentation!" -ForegroundColor Yellow
