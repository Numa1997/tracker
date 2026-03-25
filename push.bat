@echo off
cd /d C:\Users\ASUS\tracker
echo.
echo === PUSHING TRACKER UPDATES ===
echo.
git add .
git commit -m "update %date% %time%"
git push
echo.
echo === DONE! Changes will be live in ~60 seconds ===
echo.
pause
