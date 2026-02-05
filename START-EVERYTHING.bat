@echo off
title User Management System - Starting Everything
color 0B
echo ========================================
echo   Starting User Management System
echo ========================================
echo.

REM Add Node.js to PATH
set "PATH=%PATH%;C:\Program Files\nodejs"

REM Check if Node.js exists
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    if exist "C:\Program Files\nodejs\node.exe" (
        set "NODEPATH=C:\Program Files\nodejs\node.exe"
    ) else (
        echo ERROR: Node.js not found!
        echo Please install Node.js from https://nodejs.org/
        pause
        exit /b 1
    )
) else (
    set "NODEPATH=node"
)

echo [1/2] Starting backend server...
echo.

REM Start server in new window
start "Backend Server" cmd /k "cd /d %~dp0backend && %NODEPATH% server.js"

REM Wait a moment for server to start
timeout /t 3 >nul

echo [2/2] Opening website in browser...
echo.

REM Open website in Chrome if available, otherwise default browser
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "%~dp0frontend\index.html"
) else (
    start "" "%~dp0frontend\index.html"
)

echo ========================================
echo   Everything is starting!
echo ========================================
echo.
echo Backend server is running in a separate window.
echo Website should open in your browser shortly.
echo.
echo Keep the server window open while using the site!
echo.
pause
