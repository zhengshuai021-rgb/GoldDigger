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

rem If a valid game server is already running, just open the browser
netstat -ano | findstr ":8144" | findstr "LISTENING" >nul 2>nul
if not errorlevel 1 (
  python -c "import urllib.request; r=urllib.request.urlopen('http://127.0.0.1:8144/index.html',timeout=2); assert b'GameCanvas' in r.read()" >nul 2>nul
  if errorlevel 1 (
    echo [ERROR] Port 8144 is occupied by a different server.
    echo Run the stop script to stop the old server, then start the game again.
    pause
    exit /b 1
  )
  echo Game server already running, opening browser...
  start "" "http://127.0.0.1:8144/index.html"
  >nul ping -n 3 127.0.0.1
  exit /b 0
)

echo Starting local server on port 8144 ...
start "goldDigger-Server" /min python "%~dp0serve_game.py"
>nul ping -n 2 127.0.0.1
python -c "import urllib.request; r=urllib.request.urlopen('http://127.0.0.1:8144/index.html',timeout=3); assert b'GameCanvas' in r.read()" >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Game server did not start correctly.
  pause
  exit /b 1
)
start "" "http://127.0.0.1:8144/index.html"
echo Opened http://127.0.0.1:8144 in your browser.
echo.
echo Note: the local server runs in a separate minimized window
echo       titled "goldDigger-Server". Close it (or run the stop script) to stop.
echo       You can close this window anytime, the game keeps running.
>nul ping -n 6 127.0.0.1
