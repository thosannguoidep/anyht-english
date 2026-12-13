@echo off
chcp 65001 >nul
echo Dang khoi dong may chu AnyhtEnglish...
node "%~dp0backend\server.cjs" --open
pause