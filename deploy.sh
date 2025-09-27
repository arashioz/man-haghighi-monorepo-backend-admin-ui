#!/bin/bash

# Mane Haghighi Monorepo Deployment Script
# This script automates the deployment process

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    if ! command_exists docker; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command_exists docker-compose; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_success "All prerequisites are met!"
}

# Function to setup environment
setup_environment() {
    print_status "Setting up environment..."
    
    if [ ! -f .env ]; then
        if [ -f env.example ]; then
            cp env.example .env
            print_warning "Created .env file from env.example. Please review and update the values."
        else
            print_error "No env.example file found. Please create a .env file manually."
            exit 1
        fi
    else
        print_success ".env file already exists."
    fi
}

# Function to build images
build_images() {
    print_status "Building Docker images..."
    
    docker-compose build --no-cache
    
    if [ $? -eq 0 ]; then
        print_success "Docker images built successfully!"
    else
        print_error "Failed to build Docker images."
        exit 1
    fi
}

# Function to start services
start_services() {
    print_status "Starting services..."
    
    docker-compose up -d
    
    if [ $? -eq 0 ]; then
        print_success "Services started successfully!"
    else
        print_error "Failed to start services."
        exit 1
    fi
}

# Function to wait for services to be ready
wait_for_services() {
    print_status "Waiting for services to be ready..."
    
    # Wait for PostgreSQL
    print_status "Waiting for PostgreSQL..."
    timeout=60
    while [ $timeout -gt 0 ]; do
        if docker-compose exec postgres pg_isready -U postgres -d mane_haghighi_db >/dev/null 2>&1; then
            print_success "PostgreSQL is ready!"
            break
        fi
        sleep 2
        timeout=$((timeout - 2))
    done
    
    if [ $timeout -le 0 ]; then
        print_error "PostgreSQL failed to start within 60 seconds."
        exit 1
    fi
    
    # Wait for Backend
    print_status "Waiting for Backend API..."
    timeout=60
    while [ $timeout -gt 0 ]; do
        if curl -f http://localhost:3000/health >/dev/null 2>&1; then
            print_success "Backend API is ready!"
            break
        fi
        sleep 2
        timeout=$((timeout - 2))
    done
    
    if [ $timeout -le 0 ]; then
        print_warning "Backend API might not be ready yet. Check logs with: make logs-backend"
    fi
    
    # Wait for Admin Panel
    print_status "Waiting for Admin Panel..."
    timeout=60
    while [ $timeout -gt 0 ]; do
        if curl -f http://localhost:3001 >/dev/null 2>&1; then
            print_success "Admin Panel is ready!"
            break
        fi
        sleep 2
        timeout=$((timeout - 2))
    done
    
    if [ $timeout -le 0 ]; then
        print_warning "Admin Panel might not be ready yet. Check logs with: make logs-admin"
    fi
}

# Function to run database migrations
run_migrations() {
    print_status "Running database migrations..."
    
    docker-compose exec backend npm run db:push
    
    if [ $? -eq 0 ]; then
        print_success "Database migrations completed!"
    else
        print_error "Failed to run database migrations."
        exit 1
    fi
}

# Function to seed database
seed_database() {
    print_status "Seeding database..."
    
    docker-compose exec backend npm run seed
    
    if [ $? -eq 0 ]; then
        print_success "Database seeded successfully!"
    else
        print_warning "Database seeding failed or skipped."
    fi
}

# Function to show deployment info
show_deployment_info() {
    echo ""
    echo "=========================================="
    echo "🚀 Deployment Completed Successfully!"
    echo "=========================================="
    echo ""
    echo "📱 Admin Panel: http://localhost:3001"
    echo "🔧 API: http://localhost:3000"
    echo "🌐 Nginx: http://localhost:80"
    echo ""
    echo "📊 Useful Commands:"
    echo "  make logs          - View all logs"
    echo "  make status        - Check service status"
    echo "  make health        - Health check"
    echo "  make shell-backend - Access backend shell"
    echo "  make shell-postgres- Access database"
    echo ""
    echo "🛑 To stop services: make down"
    echo "🔄 To restart: make restart"
    echo "🧹 To clean up: make clean"
    echo ""
}

# Function to cleanup on error
cleanup() {
    print_error "Deployment failed. Cleaning up..."
    docker-compose down
    exit 1
}

# Main deployment function
main() {
    echo "=========================================="
    echo "🚀 Mane Haghighi Monorepo Deployment"
    echo "=========================================="
    echo ""
    
    # Set trap for cleanup on error
    trap cleanup ERR
    
    # Run deployment steps
    check_prerequisites
    setup_environment
    build_images
    start_services
    wait_for_services
    run_migrations
    seed_database
    show_deployment_info
    
    print_success "Deployment completed successfully! 🎉"
}

# Run main function
main "$@"
