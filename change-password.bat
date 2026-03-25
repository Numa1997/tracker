@echo off
cd /d C:\Users\ASUS\tracker
echo.
echo ========================================
echo   TRACKER - CHANGE PASSCODE
echo ========================================
echo.
echo Enter your new 8-digit passcode:
echo (numbers only, exactly 8 digits)
echo.
set /p NEWPASS="New passcode: "

:: Validate length
setlocal enabledelayedexpansion
set "len=0"
set "tmp=%NEWPASS%"
:loop
if defined tmp (
    set "tmp=!tmp:~1!"
    set /a len+=1
    goto loop
)

if not !len!==8 (
    echo.
    echo ERROR: Passcode must be exactly 8 digits. You entered !len! characters.
    echo.
    pause
    exit /b 1
)

:: Write the updated Passcode.jsx using PowerShell for reliability
powershell -Command "(Get-Content 'src\components\Auth\Passcode.jsx') -replace \"const PASSCODE = '[0-9]*'\", \"const PASSCODE = '%NEWPASS%'\" | Set-Content 'src\components\Auth\Passcode.jsx'"

echo.
echo Passcode changed to: %NEWPASS%
echo.
echo Now rebuilding and pushing to GitHub...
echo.
call npm run build
git add .
git commit -m "update passcode"
git push
echo.
echo ========================================
echo   DONE! New passcode is live in ~60s
echo ========================================
echo.
pause
