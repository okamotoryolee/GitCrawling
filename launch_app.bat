@echo off
cd /d "%~dp0"
title GitHub Info Extractor Launcher

echo ===================================================
echo   GitHub Info Extractor Initialization
echo ===================================================
echo.
echo 1. Starting local server...
echo 2. Opening web browser...
echo.
echo Please wait...

start http://localhost:3000

call npm run dev
pause
