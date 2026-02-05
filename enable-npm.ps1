# Add Node.js to PATH for this PowerShell session
$env:PATH += ";C:\Program Files\nodejs"

Write-Host "Node.js has been added to PATH for this session!" -ForegroundColor Green
Write-Host "You can now use 'npm' and 'node' commands." -ForegroundColor Green
Write-Host ""
Write-Host "To verify, try:" -ForegroundColor Yellow
Write-Host "  npm --version" -ForegroundColor Cyan
Write-Host "  node --version" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the server:" -ForegroundColor Yellow
Write-Host "  cd backend" -ForegroundColor Cyan
Write-Host "  npm start" -ForegroundColor Cyan
Write-Host "  (or: node server.js)" -ForegroundColor Cyan
