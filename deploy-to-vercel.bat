@echo off
REM Quick Deploy to Vercel Script for Windows

echo.
echo ========================================
echo  DEPLOY TETRIS GAME TO VERCEL
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo Download from: https://git-scm.com/download/win
    pause
    exit /b 1
)

REM Check if user is in correct directory
if not exist "package.json" (
    echo ERROR: This script must be run from the tetris folder
    echo Current location: %cd%
    pause
    exit /b 1
)

echo Step 1: Initializing Git repository...
git init

echo Step 2: Adding all files...
git add .

echo Step 3: Creating initial commit...
git commit -m "Initial Tetris game upload"

echo.
echo ========================================
echo NEXT STEPS:
echo ========================================
echo.
echo 1. Go to: https://github.com/signup
echo    - Create a GitHub account (if needed)
echo    - Verify your email
echo.
echo 2. Create a new repository on GitHub:
echo    - Go to https://github.com/new
echo    - Name it: tetris-game
echo    - Click "Create repository"
echo.
echo 3. Copy the commands shown on GitHub
echo    (They will look like):
echo    git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 4. Run those commands in PowerShell here
echo.
echo 5. Go to https://vercel.com/signup
echo    - Sign up with GitHub
echo    - Import your tetris-game repository
echo    - Click Deploy
echo.
echo 6. Your game will be live in 2 minutes!
echo.
echo ========================================
echo.
pause
