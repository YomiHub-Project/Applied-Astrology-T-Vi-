@echo off
echo Applied Astrology 0.0.2 - publish to GitHub (commit, push, Release, verify)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0build_release_0.0.2.ps1" -Phase publish
echo.
echo Xong. Nhan phim bat ky de dong.
pause >nul
