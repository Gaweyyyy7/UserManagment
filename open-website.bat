@echo off
echo Opening website...
start "" "%~dp0frontend\index.html"
timeout /t 2 >nul
echo Website should be open in your browser now!
echo.
echo If it didn't open, try:
echo 1. Right-click frontend\index.html
echo 2. Select "Open with"
echo 3. Choose your browser (Chrome, Edge, Firefox, etc.)
echo.
pause
