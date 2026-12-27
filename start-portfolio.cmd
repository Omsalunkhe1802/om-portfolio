@echo off
rem Double-click to run the site. Keep this window open while you use it.
cd /d "%~dp0"
if not exist node_modules call npm install --ignore-scripts
call npm run dev -- --open
pause
