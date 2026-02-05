@echo off
title Backend Server
color 0A
echo ========================================
echo    Starting Backend Server
echo ========================================
echo.

REM Add Node.js to PATH
set "PATH=%PATH%;C:\Program Files\nodejs"

REM Check if Node.js exists
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js not found!
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Node.js found!
echo.

REM Navigate to backend directory
cd /d "%~dp0backend"
if not exist "server.js" (
    echo ERROR: server.js not found in backend folder!
    echo.
    pause
    exit /b 1
)

echo Starting server...
echo Server will run on http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Start the server
node server.js

REM If server stops, pause to see any errors
pause
