#!/bin/bash

# Campus Placement Platform Deployment Script
# This script helps deploy the application to various platforms

echo "🚀 Campus Placement Platform Deployment Script"
echo "=============================================="

# Function to deploy frontend to Vercel
deploy_frontend_vercel() {
    echo "📦 Deploying Frontend to Vercel..."
    
    cd frontend
    
    # Install Vercel CLI if not installed
    if ! command -v vercel &> /dev/null; then
        echo "Installing Vercel CLI..."
        npm install -g vercel
    fi
    
    # Deploy
    vercel --prod
    
    cd ..
    echo "✅ Frontend deployed to Vercel!"
}

# Function to deploy backend to Railway
deploy_backend_railway() {
    echo "🔧 Deploying Backend to Railway..."
    
    cd backend
    
    # Install Railway CLI if not installed
    if ! command -v railway &> /dev/null; then
        echo "Installing Railway CLI..."
        npm install -g @railway/cli
    fi
    
    # Login and deploy
    railway login
    railway up --detach
    
    cd ..
    echo "✅ Backend deployed to Railway!"
}

# Function to deploy with Docker
deploy_docker() {
    echo "🐳 Deploying with Docker..."
    
    # Build and run with docker-compose
    docker-compose down
    docker-compose build
    docker-compose up -d
    
    echo "✅ Application deployed with Docker!"
    echo "Frontend: http://localhost:3000"
    echo "Backend: http://localhost:5000"
}

# Function to setup environment files
setup_env() {
    echo "⚙️ Setting up environment files..."
    
    # Frontend .env
    if [ ! -f "frontend/.env" ]; then
        cp frontend/env.example frontend/.env
        echo "📝 Created frontend/.env - Please update with your Supabase credentials"
    fi
    
    # Backend .env
    if [ ! -f "backend/.env" ]; then
        cp backend/env.example backend/.env
        echo "📝 Created backend/.env - Please update with your Supabase credentials"
    fi
    
    # Docker .env
    if [ ! -f ".env" ]; then
        echo "SUPABASE_URL=your_supabase_project_url" > .env
        echo "SUPABASE_ANON_KEY=your_supabase_anon_key" >> .env
        echo "SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key" >> .env
        echo "📝 Created .env - Please update with your Supabase credentials"
    fi
    
    echo "✅ Environment files created!"
}

# Main menu
echo "Select deployment option:"
echo "1) Setup environment files"
echo "2) Deploy with Docker"
echo "3) Deploy frontend to Vercel"
echo "4) Deploy backend to Railway"
echo "5) Full deployment (Vercel + Railway)"
echo "6) Exit"

read -p "Enter your choice (1-6): " choice

case $choice in
    1)
        setup_env
        ;;
    2)
        deploy_docker
        ;;
    3)
        deploy_frontend_vercel
        ;;
    4)
        deploy_backend_railway
        ;;
    5)
        setup_env
        deploy_frontend_vercel
        deploy_backend_railway
        ;;
    6)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid option. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment completed!"
echo "📖 Check README.md for detailed setup instructions"
