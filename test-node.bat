@echo off
echo Testing Node.js installation...
echo.

set "PATH=%PATH%;C:\Program Files\nodejs"

where node >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo SUCCESS: Node.js is found!
    echo.
    node --version
    npm --version
) else (
    echo ERROR: Node.js not found in PATH
    echo.
    echo Trying direct path...
    if exist "C:\Program Files\nodejs\node.exe" (
        echo Node.js found at: C:\Program Files\nodejs\node.exe
        "C:\Program Files\nodejs\node.exe" --version
    ) else (
        echo Node.js is NOT installed!
        echo Please install from https://nodejs.org/
    )
)

echo.
pause
