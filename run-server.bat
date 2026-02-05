@echo off
title Backend Server - User Management System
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
    echo Trying direct path...
    if exist "C:\Program Files\nodejs\node.exe" (
        set "NODEPATH=C:\Program Files\nodejs\node.exe"
    ) else (
        echo.
        echo Please install Node.js from https://nodejs.org/
        echo.
        pause
        exit /b 1
    )
) else (
    set "NODEPATH=node"
)

echo Node.js found!
echo.

REM Navigate to backend directory
cd /d "%~dp0backend"
if not exist "server.js" (
    echo ERROR: server.js not found!
    echo Current directory: %CD%
    echo.
    pause
    exit /b 1
)

echo Starting server on http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Start the server
%NODEPATH% server.js

REM If we get here, server stopped
echo.
echo Server stopped.
pause
