#!/usr/bin/env pwsh
# Tetris Game - Easy Launcher for PowerShell

Write-Host ""
Write-Host "======================================"
Write-Host "  TETRIS GAME LAUNCHER"
Write-Host "======================================"
Write-Host ""

# Check if Node.js is installed
$nodeCheck = & where.exe node 2>$null
if (-not $nodeCheck) {
    Write-Host "ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please download and install Node.js from:" -ForegroundColor Yellow
    Write-Host "https://nodejs.org/"
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "[1/3] Checking Node.js..." -ForegroundColor Green
Write-Host "      Node version: $(&node --version)" -ForegroundColor Cyan
Write-Host "      npm version: $(&npm --version)" -ForegroundColor Cyan
Write-Host ""

# Check if dependencies are installed
if (-not (Test-Path "node_modules")) {
    Write-Host "[2/3] Installing dependencies..." -ForegroundColor Green
    & npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install dependencies!" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
    Write-Host "      Dependencies installed! OK" -ForegroundColor Green
} else {
    Write-Host "[2/3] Dependencies already installed..." -ForegroundColor Green
    Write-Host "      OK" -ForegroundColor Green
}

Write-Host ""
Write-Host "[3/3] Starting development server..." -ForegroundColor Green
Write-Host ""
Write-Host "======================================"
Write-Host "  Starting Tetris Game..."
Write-Host "======================================"
Write-Host ""
Write-Host "The game will open at:" -ForegroundColor Yellow
Write-Host "http://localhost:3000/" -ForegroundColor Cyan
Write-Host ""
Write-Host "To stop the server:" -ForegroundColor Yellow
Write-Host "Press Ctrl+C" -ForegroundColor Cyan
Write-Host ""
Write-Host "======================================"
Write-Host ""

# Start the dev server
& npm run dev
