@echo off
echo ========================================
echo    CALCULATOR SITE - SETUP GUIDE
echo ========================================
echo.
echo STEP 1: Install Required Software
echo ---------------------------------
echo 1. Download Node.js: https://nodejs.org/
echo 2. Download Git: https://git-scm.com/download/win
echo.
echo STEP 2: After Installing, Run These Commands
echo ---------------------------------------------
echo.
echo    cd "%~dp0"
echo    npm install
echo    npm start
echo.
echo Then open http://localhost:3000 in your browser!
echo.
echo ========================================
echo    DEPLOY TO GITHUB + RENDER
echo ========================================
echo.
echo 1. Create a GitHub account: https://github.com
echo 2. Create a new repository named: calculator-site
echo 3. Run these commands:
echo.
echo    git init
echo    git add .
echo    git commit -m "Initial commit"
echo    git branch -M main
echo    git remote add origin https://github.com/YOUR_USERNAME/calculator-site.git
echo    git push -u origin main
echo.
echo 4. Go to https://render.com
echo 5. Click "New Web Service"
echo 6. Connect your GitHub repo
echo 7. Your site will be live!
echo.
pause
