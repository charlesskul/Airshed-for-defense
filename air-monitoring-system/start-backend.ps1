# Start Backend Server
# Run this in Terminal 1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Starting A.I.R. Backend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location services\backend

Write-Host "Starting Express server on port 8080..." -ForegroundColor Yellow
Write-Host ""
Write-Host "API will be available at:" -ForegroundColor Green
Write-Host "  http://localhost:8080/api/v1" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

npm run dev
