@echo off
title stop goldDigger server
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8143" ^| findstr "LISTENING"') do taskkill /f /pid %%a >nul 2>nul
echo Local game server (port 8144) stopped.
>nul ping -n 3 127.0.0.1
