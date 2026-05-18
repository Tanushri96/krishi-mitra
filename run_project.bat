@echo off
echo ============================================
echo KrishiMitra - Farmer Advisory Copilot
echo ============================================
echo.
echo Starting the application...
echo.

REM Check if Docker is running
docker --version >nul 2>&1
if errorlevel 1 (
    echo Docker is not installed or not running.
    echo Please install Docker Desktop and start it.
    pause
    exit /b 1
)

echo 1. Setting up environment...
if not exist "backend\.env" (
    echo Creating backend environment file...
    copy "backend\.env.example" "backend\.env"
    echo Please edit backend/.env with your API keys
)

if not exist "frontend\.env.local" (
    echo Creating frontend environment file...
    copy "frontend\.env.example" "frontend\.env.local"
)

echo.
echo 2. Starting services with Docker Compose...
echo This may take a few minutes on first run...
echo.

docker-compose up -d

echo.
echo ============================================
echo Services are starting...
echo.
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo To view logs: docker-compose logs -f
echo To stop: docker-compose down
echo ============================================
echo.
echo Waiting for services to be ready...

REM Wait for services to start
timeout /t 10 /nobreak >nul

echo.
echo Opening browser...
start http://localhost:3000

echo.
echo Press any key to stop services and exit...
pause >nul

echo.
echo Stopping services...
docker-compose down

echo Done.