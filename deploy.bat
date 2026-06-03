@echo off
echo ========================================
echo OG Image API - Deployment Script
echo ========================================
echo.

echo Step 1: Checking if Git is installed...
git --version >nul 2>&1
if errorlevel 1 (
    echo Error: Git is not installed. Please install Git first.
    echo Download from: https://git-scm.com/downloads
    pause
    exit /b 1
)
echo Git is installed.

echo.
echo Step 2: Initializing Git repository...
if not exist ".git" (
    git init
    echo Git repository initialized.
) else (
    echo Git repository already exists.
)

echo.
echo Step 3: Adding files to Git...
git add .
git commit -m "Initial commit: OG Image API"

echo.
echo Step 4: Creating GitHub repository...
echo.
echo Please follow these steps:
echo 1. Go to https://github.com/new
echo 2. Create a new repository named "og-image-api"
echo 3. Make it PUBLIC (for free Vercel deployment)
echo 4. Do NOT initialize with README
echo 5. Copy the repository URL
echo.
set /p GITHUB_URL="Enter your GitHub repository URL: "

echo.
echo Step 5: Pushing to GitHub...
git remote add origin %GITHUB_URL%
git branch -M main
git push -u origin main

echo.
echo Step 6: Deploying to Vercel...
echo.
echo Please follow these steps:
echo 1. Go to https://vercel.com
echo 2. Sign up with GitHub (use VPN if needed)
echo 3. Click "New Project"
echo 4. Import "og-image-api" repository
echo 5. Click "Deploy"
echo.
echo After deployment, your API will be live at:
echo https://og-image-api.vercel.app
echo.
echo Step 7: Setting up Lemon Squeezy...
echo.
echo Please follow these steps:
echo 1. Go to https://lemonsqueezy.com
echo 2. Sign up (use VPN if needed)
echo 3. Connect your PayPal account
echo 4. Create products:
echo    - Pro Plan: $7/month
echo    - Business Plan: $25/month
echo 5. Go to Settings ^> Webhooks
echo 6. Add webhook URL: https://og-image-api.vercel.app/api/webhook
echo 7. Copy the webhook secret
echo.
echo Step 8: Adding environment variables to Vercel...
echo.
echo In your Vercel project settings:
echo 1. Go to Settings ^> Environment Variables
echo 2. Add the following variables:
echo    LEMON_SQUEEZY_WEBHOOK_SECRET=your_webhook_secret
echo    LEMON_SQUEEZY_API_KEY=your_api_key
echo.
echo ========================================
echo Deployment Complete!
echo ========================================
echo.
echo Your OG Image API is now live at:
echo https://og-image-api.vercel.app
echo.
echo Next steps:
echo 1. Test the API: /playground
echo 2. Read the docs: /docs
echo 3. Set up pricing: /pricing
echo 4. Start promoting!
echo.
pause
