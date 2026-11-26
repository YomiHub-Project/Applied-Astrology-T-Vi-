@echo off
rem Yomi-Applied Astrology v0.0.7 - re-run only the Windows tests (no build, no publish) into test_reports\0.0.7_windows_retest
cd /d "%~dp0.."
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0..\build_release_0.0.7.ps1" -Phase test -WindowsOnly -ReportTag _windows_retest
pause
