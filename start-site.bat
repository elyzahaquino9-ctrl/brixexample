@echo off
setlocal
cd /d "%~dp0"
start "NO RULES preview server" /min cmd /c "python -m http.server 8766 --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8766/index.html"
