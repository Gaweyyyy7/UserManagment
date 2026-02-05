@echo off
echo Opening website in Google Chrome...
start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "%~dp0frontend\index.html"
timeout /t 1 >nul
echo Website opened!
pause
