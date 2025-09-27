#!/bin/bash

# Quick deployment script for Mane Haghighi Monorepo
# Usage: ./quick-deploy.sh [production|development]

set -e

MODE=${1:-production}

echo "🚀 Mane Haghighi Monorepo - Quick Deploy"
echo "Mode: $MODE"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "⚠️  Please edit .env file with your settings before running again."
    exit 1
fi

# Set environment based on mode
if [ "$MODE" = "development" ]; then
    export NODE_ENV=development
    echo "🔧 Development mode"
else
    export NODE_ENV=production
    echo "🏭 Production mode"
fi

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker-compose down 2>/dev/null || true

# Build and start
echo "🔨 Building and starting services..."
docker-compose up -d --build

# Wait for services
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check health
echo "🏥 Checking service health..."
if curl -f http://localhost:3000/health >/dev/null 2>&1; then
    echo "✅ Backend API is healthy"
else
    echo "❌ Backend API is not responding"
fi

if curl -f http://localhost:3001 >/dev/null 2>&1; then
    echo "✅ Admin Panel is healthy"
else
    echo "❌ Admin Panel is not responding"
fi

echo ""
echo "🎉 Deployment completed!"
echo "📱 Admin Panel: http://localhost:3001"
echo "🔧 API: http://localhost:3000"
echo "🌐 Nginx: http://localhost:80"
echo ""
echo "📊 To view logs: docker-compose logs -f"
echo "🛑 To stop: docker-compose down"
