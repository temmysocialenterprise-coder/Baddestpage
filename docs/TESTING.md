# Testing Guide

## Test Structure

```
project/
├── backend/
│   └── src/
│       └── __tests__/
│           ├── unit/
│           ├── integration/
│           └── e2e/
└── frontend/
    └── src/
        └── __tests__/
            ├── unit/
            ├── components/
            └── pages/
```

## Backend Testing

### Unit Tests

```bash
# Run tests
npm test

# Watch mode
npm test:watch

# With coverage
npm test -- --coverage
```

### Integration Tests

Test API endpoints with database:

```typescript
// __tests__/integration/auth.test.ts
import request from 'supertest';
import app from '../../index';

describe('Auth API', () => {
  it('should register a user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('token');
  });
});
```

## Frontend Testing

### Component Tests

```typescript
// __tests__/components/ProductCard.test.tsx
import { render, screen } from '@testing-library/react';
import ProductCard from '@components/ProductCard';

test('renders product information', () => {
  const product = {
    id: '1',
    title: 'Test Product',
    price: 9.99,
    seller: 'test-seller',
    rating: 4.5,
  };

  render(<ProductCard product={product} />);
  expect(screen.getByText('Test Product')).toBeInTheDocument();
});
```

### Page Tests

```typescript
// __tests__/pages/marketplace.test.tsx
import { render, screen } from '@testing-library/react';
import Marketplace from '@pages/marketplace';

test('renders marketplace page', () => {
  render(<Marketplace />);
  expect(screen.getByText('Marketplace')).toBeInTheDocument();
});
```

## E2E Testing

### Cypress Tests

```bash
npm install --save-dev cypress
npx cypress open
```

```typescript
// cypress/e2e/checkout.cy.ts
describe('Checkout Flow', () => {
  it('should complete purchase', () => {
    cy.visit('http://localhost:3000');
    cy.get('[data-testid="product-1"]').click();
    cy.get('button:contains("Add to Cart")').click();
    cy.get('a:contains("Cart")').click();
    cy.get('button:contains("Checkout")').click();
    cy.get('input[name="email"]').type('buyer@example.com');
    cy.get('button:contains("Pay")').click();
    cy.contains('Order Confirmed').should('be.visible');
  });
});
```

## Coverage Reports

```bash
# Generate coverage
npm test -- --coverage

# View HTML report
open coverage/lcov-report/index.html
```

Target coverage:
- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%
