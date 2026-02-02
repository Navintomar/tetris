@echo off
REM Tetris Game - Easy Launcher for Windows
REM This script will set up and run the game automatically

echo.
echo ======================================
echo   TETRIS GAME LAUNCHER
echo ======================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please download and install Node.js from:
    echo https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [1/3] Checking Node.js... OK
echo.

REM Check if npm install is needed
if not exist "node_modules" (
    echo [2/3] Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo Dependencies installed! OK
) else (
    echo [2/3] Dependencies already installed... OK
)

echo.
echo [3/3] Starting development server...
echo.
echo ======================================
echo   Starting Tetris Game...
echo ======================================
echo.
echo The game will open at: http://localhost:3000/
echo.
echo To stop the server: Press Ctrl+C
echo.
echo ======================================
echo.

REM Start the dev server
call npm run dev

pause
