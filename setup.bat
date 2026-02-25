@echo off
REM Spotify Genre Clustering System - Setup Script for Windows

echo.
echo 🎵 Spotify Genre Clustering System - Setup (Windows)
echo =================================================
echo.

REM Check Python
echo 📍 Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is required but not found.
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)
for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
echo ✅ Python %PYTHON_VERSION% found
echo.

REM Backend Setup
echo 🔧 Setting up Backend...
echo =======================
cd backend

if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
)

echo 📦 Activating virtual environment...
call venv\Scripts\activate.bat

echo 📦 Installing Python dependencies...
pip install -r requirements.txt

echo ✅ Backend setup complete!
echo.

REM Frontend Setup
cd ..\frontend

echo 🎨 Setting up Frontend...
echo =========================

echo 📍 Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is required but not found.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
for /f %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js %NODE_VERSION% found
echo.

if not exist "node_modules" (
    echo 📦 Installing npm dependencies...
    call npm install
) else (
    echo ✅ Node modules already installed
)

echo ✅ Frontend setup complete!
echo.

REM Setup Complete
echo ✨ Setup Complete! ✨
echo ====================
echo.
echo To run the application:
echo.
echo Terminal 1 - Backend (FastAPI):
echo   cd backend
echo   venv\Scripts\activate.bat
echo   python main.py
echo.
echo Terminal 2 - Frontend (React):
echo   cd frontend
echo   npm start
echo.
echo Then open http://localhost:3000 in your browser
echo.
echo API Documentation: http://localhost:8000/docs
echo.
pause
