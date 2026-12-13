@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo =========================================================
echo Dang day ma nguon AnyhtEnglish len GitHub (nhanh main)...
echo Neu cua so Git Credential Manager hien ra, hay bam
echo "Sign in with your browser" de xac thuc GitHub 1 lan duy nhat!
echo =========================================================
git push -u origin main
echo.
pause
