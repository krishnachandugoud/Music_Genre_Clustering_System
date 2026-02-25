#!/usr/bin/env bash

# Spotify Genre Clustering System - Setup Script
# This script automates the installation and setup process

set -e

echo "🎵 Spotify Genre Clustering System - Setup"
echo "========================================="
echo ""

# Check Python version
echo "📍 Checking Python installation..."
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi
PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
echo "✅ Python $PYTHON_VERSION found"
echo ""

# Backend Setup
echo "🔧 Setting up Backend..."
echo "========================"
cd backend

if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

echo "📦 Activating virtual environment..."
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

echo "📦 Installing Python dependencies..."
pip install -r requirements.txt

echo "✅ Backend setup complete!"
echo ""

# Frontend Setup
echo "🎨 Setting up Frontend..."
echo "========================="
cd ../frontend

echo "📍 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed."
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
NODE_VERSION=$(node --version)
echo "✅ Node.js $NODE_VERSION found"
echo ""

echo "📦 Installing npm dependencies..."
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "Node modules already installed"
fi

echo "✅ Frontend setup complete!"
echo ""

# Setup Complete
echo "✨ Setup Complete! ✨"
echo "===================="
echo ""
echo "To run the application:"
echo ""
echo "Terminal 1 - Backend (FastAPI):"
echo "  cd backend"
echo "  source venv/bin/activate  (or venv\\Scripts\\activate on Windows)"
echo "  python main.py"
echo ""
echo "Terminal 2 - Frontend (React):"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "API Documentation: http://localhost:8000/docs"
echo ""
