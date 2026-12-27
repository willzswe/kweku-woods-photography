@echo off
cd /d "%~dp0"
set PORT=0
node scripts\serve.mjs --open
if errorlevel 1 pause
