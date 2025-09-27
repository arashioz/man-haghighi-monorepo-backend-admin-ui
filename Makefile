# Mane Haghighi Monorepo Docker Management

.PHONY: help build up down restart logs clean dev prod

# Default target
help: ## Show this help message
	@echo "Mane Haghighi Monorepo Docker Commands:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# Development commands
dev: ## Start development environment
	@echo "Starting development environment..."
	docker-compose -f docker-compose.yml up -d postgres
	@echo "PostgreSQL started. Run 'npm run dev' in separate terminals for API and Admin."

# Production commands
build: ## Build all Docker images
	@echo "Building Docker images..."
	docker-compose build

up: ## Start production environment
	@echo "Starting production environment..."
	docker-compose up -d
	@echo "All services started!"

down: ## Stop all services
	@echo "Stopping all services..."
	docker-compose down

restart: ## Restart all services
	@echo "Restarting all services..."
	docker-compose restart

# Logging commands
logs: ## Show logs for all services
	docker-compose logs -f

logs-backend: ## Show backend logs
	docker-compose logs -f backend

logs-admin: ## Show admin logs
	docker-compose logs -f admin

logs-postgres: ## Show postgres logs
	docker-compose logs -f postgres

logs-nginx: ## Show nginx logs
	docker-compose logs -f nginx

# Database commands
db-reset: ## Reset database (WARNING: This will delete all data!)
	@echo "WARNING: This will delete all data!"
	@read -p "Are you sure? (y/N): " confirm && [ "$$confirm" = "y" ]
	docker-compose down -v
	docker-compose up -d postgres
	sleep 10
	docker-compose exec backend npm run db:push
	docker-compose exec backend npm run seed

db-migrate: ## Run database migrations
	docker-compose exec backend npm run db:push

db-seed: ## Seed database with initial data
	docker-compose exec backend npm run seed

# Utility commands
clean: ## Clean up Docker resources
	@echo "Cleaning up Docker resources..."
	docker-compose down -v
	docker system prune -f
	docker volume prune -f

status: ## Show status of all services
	docker-compose ps

shell-backend: ## Open shell in backend container
	docker-compose exec backend sh

shell-admin: ## Open shell in admin container
	docker-compose exec admin sh

shell-postgres: ## Open shell in postgres container
	docker-compose exec postgres psql -U postgres -d mane_haghighi_db

# Quick deployment
deploy: build up ## Build and deploy to production
	@echo "Deployment completed!"
	@echo "Admin Panel: http://localhost:3001"
	@echo "API: http://localhost:3000"
	@echo "Nginx: http://localhost:80"

# Health check
health: ## Check health of all services
	@echo "Checking service health..."
	@curl -f http://localhost:3000/health || echo "Backend: ❌"
	@curl -f http://localhost:3001 || echo "Admin: ❌"
	@curl -f http://localhost:80/health || echo "Nginx: ❌"
