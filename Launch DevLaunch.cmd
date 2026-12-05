@echo off
title DevLaunch
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found in PATH.
  echo Install Node.js, or open the project and run "bun run dev".
  pause
  exit /b 1
)
node "%~dp0scripts\serve-local.mjs"
if errorlevel 1 pause
