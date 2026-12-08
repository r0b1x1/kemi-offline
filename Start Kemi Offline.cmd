@echo off
setlocal
cd /d "%~dp0"
if not exist "release\Kemi-Offline-1.12.0-win32-x64\Kemi-Offline.exe" (
  echo Programmet mangler. Se README.md.
  pause
  exit /b 1
)
start "" "release\Kemi-Offline-1.12.0-win32-x64\Kemi-Offline.exe"
