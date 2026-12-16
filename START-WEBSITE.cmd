@echo off
cd /d "%~dp0"
where npm >nul 2>&1 || (echo Install Node.js first. & pause & exit /b 1)
call npm install || (pause & exit /b 1)
start "" http://localhost:3000
call npm run dev
pause
