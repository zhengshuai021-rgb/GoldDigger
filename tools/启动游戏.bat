@echo off
title goldDigger - gold miner
cd /d "%~dp0"

rem Check python availability
where python >nul 2>nul
if errorlevel 1 (
  echo [ERROR] python not found. Install Python 3 and add it to PATH first.
  pause
  exit /b 1
)

rem If port 8144 is already serving, just open the browser
netstat -ano | findstr ":8143" | findstr "LISTENING" >nul 2>nul
if not errorlevel 1 (
  echo Server already running, opening browser...
  start "" "http://127.0.0.1:8144/index.html"
  >nul ping -n 3 127.0.0.1
  exit /b 0
)

echo Starting local server on port 8144 ...
start "goldDigger-Server" /min python "%~dp0serve_game.py"
>nul ping -n 2 127.0.0.1
start "" "http://127.0.0.1:8144/index.html"
echo Opened http://127.0.0.1:8144 in your browser.
echo.
echo Note: the local server runs in a separate minimized window
echo       titled "goldDigger-Server". Close it (or run the stop script) to stop.
echo       You can close this window anytime, the game keeps running.
>nul ping -n 6 127.0.0.1
