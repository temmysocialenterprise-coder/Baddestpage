# Troubleshooting Guide

## Common Issues

### Port Already in Use

```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 <PID>

# Or use different port
PORT=5001 npm run dev
```

### Database Connection Failed

```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT 1"

# Test connection string
psql "postgresql://user:password@localhost:5432/baddestpage"

# Verify environment variables
echo $DB_HOST
echo $DB_PORT
echo $DB_NAME
```

### Redis Connection Issues

```bash
# Test Redis connection
redis-cli ping

# Check Redis is running
ps aux | grep redis

# Restart Redis
redis-cli shutdown
redis-server
```

### Docker Issues

```bash
# Clean up containers
docker-compose down -v

# Rebuild images
docker-compose build --no-cache

# View logs
docker-compose logs -f backend
```

### Authentication Not Working

```bash
# Check JWT_SECRET is set
echo $JWT_SECRET

# Verify token format
# Should be: Authorization: Bearer <token>

# Decode JWT
jwt decode <token>
```

### Payment Processing Fails

```bash
# Check Stripe keys
echo $STRIPE_PUBLIC_KEY
echo $STRIPE_SECRET_KEY

# Test with Stripe CLI
stripe listen --forward-to localhost:5000/webhook
```

## Debugging

### Enable Debug Logging

```bash
# Backend
DEBUG=* npm run dev

# Frontend
DEBUG_PRINT_LIMIT=10000 npm run dev
```

### Check Application Logs

```bash
# Docker logs
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Follow logs
tail -f logs/app.log
```

### Database Debugging

```bash
# Connect to database
psql -U postgres -d baddestpage

# List tables
\dt

# Describe table
\d+ users

# Run query
SELECT * FROM users LIMIT 5;
```

### API Testing

```bash
# Test endpoint with curl
curl -X GET http://localhost:5000/api/products

# With authentication
curl -X GET http://localhost:5000/api/orders \
  -H "Authorization: Bearer <token>"

# POST request
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

## Performance Optimization

### Slow API Responses

```bash
# Check database query performance
EXPLAIN ANALYZE SELECT * FROM products;

# Add indexes
CREATE INDEX idx_products_type ON products(type);

# Check Redis cache hit rate
redis-cli INFO stats
```

### Memory Leaks

```bash
# Monitor memory usage
node --inspect src/index.ts

# Open Chrome DevTools
chrome://inspect
```

## Getting Help

- Check GitHub Issues: https://github.com/temmysocialenterprise-coder/Baddestpage/issues
- Review API Documentation: `docs/API.md`
- Check Architecture: `docs/ARCHITECTURE.md`
- File an issue: https://github.com/temmysocialenterprise-coder/Baddestpage/issues/new
