@echo off
setlocal
echo ==========================================
echo    PREPARING CALCULATOR FOR HOSTING
echo ==========================================
echo.

:: 1. Check for Git
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] Git is not installed.
    echo [*] Attempting to install Git via Winget...
    winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
    
    if %errorlevel% neq 0 (
        echo.
        echo [X] Automated installation failed.
        echo Please install Git manually from: https://git-scm.com/download/win
        pause
        exit /b
    )
    echo.
    echo [!] Git installed! Please RESTART this script (close and open again) to refresh path.
    pause
    exit /b
)

:: 2. Initialize Git
if not exist .git (
    echo [*] Initializing Git repository...
    git init
    git branch -M main
) else (
    echo [*] Git repository already initialized.
)

:: 3. Add Files
echo [*] Adding files...
git add .
git commit -m "Ready for hosting: Complete full-stack calculator"

:: 4. Remote Setup
echo.
echo ==========================================
echo    GITHUB CONNECTION
echo ==========================================
echo.
echo Please create a new repository on GitHub: https://github.com/new
echo Name it: calculator-site
echo.
set /p REPO_URL="Enter the provided HTTPS URL (e.g., https://github.com/user/repo.git): "

git remote add origin %REPO_URL%
git remote set-url origin %REPO_URL%

:: 5. Push
echo.
echo [*] Pushing to GitHub...
echo    (You may be asked to sign in via browser)
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ==========================================
    echo    SUCCESS! 🚀
    echo ==========================================
    echo Your code is now on GitHub.
    echo.
    echo NEXT STEPS for HOSTING:
    echo 1. Go to https://render.com
    echo 2. Click "New Web Service"
    echo 3. Select your repository
    echo 4. Click "Deploy" (It will auto-detect settings)
) else (
    echo.
    echo [!] Push failed. Please check your URL and try again.
)

pause
