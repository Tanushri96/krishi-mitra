@echo off
echo ========================================
echo KrishiMitra - Project Setup Script
echo ========================================
echo.

echo Step 1: Setting up environment files...
if not exist "backend\.env" (
    copy "backend\.env.example" "backend\.env"
    echo Created backend/.env file
) else (
    echo backend/.env already exists
)

if not exist "frontend\.env.local" (
    copy "frontend\.env.example" "frontend\.env.local"
    echo Created frontend/.env.local file
) else (
    echo frontend/.env.local already exists
)

echo.
echo Step 2: Installing dependencies...
echo Installing backend dependencies...
cd backend
pip install -r requirements.txt
cd ..

echo Installing frontend dependencies...
cd frontend
npm install
cd ..

echo.
echo Step 3: Setting up Docker containers...
echo Starting Docker Compose services...
docker-compose up -d

echo.
echo Step 4: Initializing database...
echo Waiting for database to be ready...
timeout /t 10 /nobreak >nul

cd backend
python migrations/init_db.py
cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Application URLs:
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo.
echo Default credentials:
echo Email: farmer1@example.com
echo Password: password123
echo.
echo To stop the application:
echo docker-compose down
echo.
pause