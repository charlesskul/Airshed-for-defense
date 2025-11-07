# Start Frontend Development Server
# Run this in Terminal 2

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Starting A.I.R. Frontend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location services\frontend

Write-Host "Starting Vite development server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Dashboard will be available at:" -ForegroundColor Green
Write-Host "  http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

npm run dev
