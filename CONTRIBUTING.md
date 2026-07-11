# Contributing to Baddestpage

Thank you for your interest in contributing! Here's how to get started.

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/Baddestpage.git`
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Set up environment: `cp .env.example .env.local`
5. Install dependencies: `npm install` in both `frontend/` and `backend/`

## Running Locally

Option 1: Using Docker
```bash
docker-compose up
```

Option 2: Manual setup
```bash
# Terminal 1: Backend
cd backend
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
npm install
npm run dev

# Terminal 3: Database setup
npx knex migrate:latest
npx knex seed:run
```

## Code Standards

- Use TypeScript for type safety
- Follow ESLint configuration
- Format with Prettier
- Write tests for new features
- Document API endpoints

## Commit Guidelines

Use conventional commits:
- `feat: add new feature`
- `fix: resolve issue`
- `docs: update documentation`
- `test: add tests`
- `refactor: code improvements`

## Pull Request Process

1. Update documentation with any changes
2. Add tests for new functionality
3. Ensure all tests pass: `npm test`
4. Push to your fork
5. Create a pull request with clear description
6. Request review from maintainers

## Issues

- Check existing issues before opening new ones
- Provide detailed reproduction steps
- Include environment information
- Use issue templates when available