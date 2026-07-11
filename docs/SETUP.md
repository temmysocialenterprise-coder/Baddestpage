# Setup Guide

## Prerequisites
- Node.js 18+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (optional)

## Local Development Setup

### Option 1: Using Docker (Recommended)

```bash
# Clone repository
git clone https://github.com/temmysocialenterprise-coder/Baddestpage.git
cd Baddestpage

# Setup environment
cp .env.example .env.local

# Start all services
docker-compose up
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- PostgreSQL: localhost:5432
- Redis: localhost:6379

### Option 2: Manual Setup

#### Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

#### Frontend Setup (in another terminal)

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

#### Database Setup

```bash
# Install PostgreSQL
# Create database
psql -U postgres -c "CREATE DATABASE baddestpage;"

# Run migrations
cd backend
knex migrate:latest
knex seed:run
```

## Environment Variables

See `.env.example` for all available configuration options.

Key variables:
- `NODE_ENV` - Development/production mode
- `JWT_SECRET` - Secret key for JWT tokens
- `DB_*` - Database connection settings
- `STRIPE_*` - Payment processing keys

## Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Production Deployment

```bash
# Build
npm run build

# Start
npm start
```

For deployment to cloud platforms, see deployment guides in `docs/`.
