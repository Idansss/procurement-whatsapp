.PHONY: help install dev build clean docker-build docker-up docker-down

help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## Install all dependencies
	npm run install:all

dev: ## Start all services in development mode
	@echo "Starting services..."
	@docker-compose up -d postgres redis elasticsearch minio mailhog
	@sleep 5
	@npm run dev:backend & npm run dev:frontend

build: ## Build all packages
	npm run build:all

clean: ## Clean all build artifacts and dependencies
	npm run clean
	rm -rf node_modules

docker-build: ## Build Docker images
	docker-compose build

docker-up: ## Start Docker containers
	docker-compose up -d

docker-down: ## Stop Docker containers
	docker-compose down

test: ## Run tests
	npm test --workspaces

lint: ## Run linters
	npm run lint --workspaces

migration: ## Run database migrations
	npm run migration:run --workspace=backend

seed: ## Seed database with sample data
	@echo "Seeding database..."
	# Add seed script here

