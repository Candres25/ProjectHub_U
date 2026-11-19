@echo off
REM Requiere Node.js 18+ instalado. Genera dist\ProjectHub_<version>_portable.exe
call npm ci
call npm run dist
pause
