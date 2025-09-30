@echo off
echo 🚀 Campus Placement Platform Deployment Script
echo ==============================================

:menu
echo.
echo Select deployment option:
echo 1) Setup environment files
echo 2) Deploy with Docker
echo 3) Install dependencies
echo 4) Run development server
echo 5) Build for production
echo 6) Exit
echo.

set /p choice="Enter your choice (1-6): "

if "%choice%"=="1" goto setup_env
if "%choice%"=="2" goto deploy_docker
if "%choice%"=="3" goto install_deps
if "%choice%"=="4" goto run_dev
if "%choice%"=="5" goto build_prod
if "%choice%"=="6" goto exit
echo ❌ Invalid option. Please try again.
goto menu

:setup_env
echo ⚙️ Setting up environment files...

if not exist "frontend\.env" (
    copy "frontend\env.example" "frontend\.env"
    echo 📝 Created frontend\.env - Please update with your Supabase credentials
)

if not exist "backend\.env" (
    copy "backend\env.example" "backend\.env"
    echo 📝 Created backend\.env - Please update with your Supabase credentials
)

if not exist ".env" (
    echo SUPABASE_URL=your_supabase_project_url > .env
    echo SUPABASE_ANON_KEY=your_supabase_anon_key >> .env
    echo SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key >> .env
    echo 📝 Created .env - Please update with your Supabase credentials
)

echo ✅ Environment files created!
goto menu

:deploy_docker
echo 🐳 Deploying with Docker...

docker-compose down
docker-compose build
docker-compose up -d

echo ✅ Application deployed with Docker!
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
goto menu

:install_deps
echo 📦 Installing dependencies...

echo Installing root dependencies...
npm install

echo Installing frontend dependencies...
cd frontend
npm install
cd ..

echo Installing backend dependencies...
cd backend
npm install
cd ..

echo ✅ All dependencies installed!
goto menu

:run_dev
echo 🚀 Starting development server...

echo Starting both frontend and backend...
start cmd /k "npm run dev"

echo ✅ Development server started!
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
goto menu

:build_prod
echo 🏗️ Building for production...

echo Building frontend...
cd frontend
npm run build
cd ..

echo ✅ Production build completed!
echo Frontend build is in: frontend\build
goto menu

:exit
echo 👋 Goodbye!
exit /b 0
