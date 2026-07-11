# Baddestpage - Social Media Accounts Marketplace

A modern e-commerce marketplace platform for selling social media accounts (TextPlus, Google Voice, Facebook, Instagram, Twitter, Snapchat, and more).

## Features

✨ **Marketplace Features**
- Browse and search social media accounts
- Secure account listings with verified sellers
- Real-time inventory management
- Multiple account types: TextPlus, Google Voice, Facebook, Instagram, Twitter, Snapchat
- Account verification and authenticity checks
- Customer reviews and ratings

🛒 **E-Commerce**
- Shopping cart and checkout
- Multiple payment methods
- Order tracking and fulfillment
- Instant delivery of account credentials
- Secure escrow system

👥 **User Management**
- Buyer profiles with purchase history
- Seller dashboard and analytics
- Admin panel for moderation
- Authentication and authorization

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- Next.js for SSR and routing
- Tailwind CSS for styling
- Redux for state management
- Stripe/PayPal integration

**Backend:**
- Node.js + Express.js
- PostgreSQL for data persistence
- Redis for caching and sessions
- JWT authentication
- RESTful API architecture

**Infrastructure:**
- Docker for containerization
- AWS/GCP for hosting
- GitHub Actions for CI/CD

## Quick Start

```bash
# Clone repository
git clone https://github.com/temmysocialenterprise-coder/Baddestpage.git
cd Baddestpage

# Setup frontend
cd frontend
npm install
npm run dev

# Setup backend (in another terminal)
cd backend
npm install
npm run dev
```

## Project Structure

```
Baddestpage/
├── frontend/           Next.js React application
├── backend/            Express.js API server
├── database/           PostgreSQL migrations and seeds
├── docker-compose.yml  Local development setup
└── docs/               Documentation
```

## Documentation

See `docs/` for:
- [API Documentation](docs/API.md)
- [Setup Guide](docs/SETUP.md)
- [Database Schema](docs/DATABASE.md)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md)

## License

MIT