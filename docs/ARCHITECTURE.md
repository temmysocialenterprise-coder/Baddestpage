# Architecture Overview

## System Design

### Frontend (Next.js)
- **UI Framework**: React 18 with TypeScript
- **Routing**: Next.js App Router
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

### Backend (Express.js)
- **Runtime**: Node.js with TypeScript
- **API**: RESTful with JSON
- **Database**: PostgreSQL with Knex migrations
- **Cache**: Redis for sessions and caching
- **Authentication**: JWT tokens
- **Payment**: Stripe integration

## Data Flow

```
┌─────────────────┐
│   Browser       │
├─────────────────┤
│  Next.js App    │
│  - Pages        │
│  - Redux Store  │
└────────┬────────┘
         │ HTTP/HTTPS
         │
┌────────▼────────┐
│  Express API    │
│  - Routes       │
│  - Controllers  │
│  - Middleware   │
└────────┬────────┘
         │
    ┌────┴────┬────────────┐
    │          │            │
┌───▼──┐  ┌───▼──┐  ┌──────▼──┐
│ PG   │  │Redis │  │Stripe   │
│ DB   │  │Cache │  │Payment  │
└──────┘  └──────┘  └─────────┘
```

## Key Features

### Authentication Flow
1. User registers/logs in
2. Backend validates credentials
3. JWT token issued
4. Token stored in Redux + localStorage
5. Token included in all API requests
6. Token verified by middleware

### Shopping Flow
1. User browses marketplace
2. Adds products to cart (Redux)
3. Proceeds to checkout
4. Payment processed via Stripe
5. Order created in database
6. Credentials delivered to buyer
7. Order tracked in dashboard

### Seller Flow
1. User registers as seller
2. Creates product listings
3. Manages inventory
4. Fulfills orders
5. Receives payments
6. Views analytics

## Deployment Architecture

```
┌──────────────────────────────────┐
│     AWS/Cloud Platform           │
├──────────────────────────────────┤
│  Load Balancer                   │
└──────────┬───────────────────────┘
           │
      ┌────┴────┐
      │          │
┌─────▼────┐ ┌──▼────────┐
│ Frontend  │ │ Backend   │
│ (S3 CDN)  │ │ (Docker)  │
└───────────┘ └──┬───────┘
                │
         ┌──────┼──────┐
         │      │      │
    ┌────▼─┐ ┌──▼──┐ ┌▼───────┐
    │ RDS  │ │Cache│ │Stripe  │
    │ DB   │ │Repo │ │API     │
    └──────┘ └─────┘ └────────┘
```

## Security Considerations

- **HTTPS**: All traffic encrypted
- **CORS**: Restricted origins
- **CSRF Protection**: Token-based
- **Input Validation**: Express-validator
- **Password Hashing**: Bcrypt with salt
- **JWT Expiry**: 7 days default
- **Rate Limiting**: Implemented per endpoint
- **SQL Injection**: Parameterized queries
- **XSS Protection**: Helmet middleware

## Scalability

- **Horizontal Scaling**: Stateless API servers
- **Caching**: Redis for hot data
- **Database**: Connection pooling
- **CDN**: Static assets via CloudFront
- **Queue**: Redis for async tasks
- **Load Balancing**: Round-robin distribution
