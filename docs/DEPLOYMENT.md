# Deployment Guide

## Prerequisites
- AWS/GCP/Azure account
- Docker installed
- GitHub account
- Domain name (optional)

## Docker Deployment

### Build Images

```bash
# Backend
cd backend
docker build -t baddestpage-backend:latest .

# Frontend
cd frontend
docker build -t baddestpage-frontend:latest .
```

### Push to Registry

```bash
# AWS ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

docker tag baddestpage-backend:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/baddestpage-backend:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/baddestpage-backend:latest
```

## AWS Deployment (ECS/Fargate)

### 1. Create RDS Database

```bash
aws rds create-db-instance \
  --db-instance-identifier baddestpage-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password <secure-password>
```

### 2. Create ElastiCache (Redis)

```bash
aws elasticache create-cache-cluster \
  --cache-cluster-id baddestpage-cache \
  --engine redis \
  --cache-node-type cache.t3.micro
```

### 3. Create ECS Cluster

```bash
aws ecs create-cluster --cluster-name baddestpage
```

### 4. Create Task Definitions

Create `backend-task.json` and `frontend-task.json` with appropriate container configs.

### 5. Create Services

```bash
aws ecs create-service \
  --cluster baddestpage \
  --service-name backend-service \
  --task-definition backend:1 \
  --desired-count 2 \
  --launch-type FARGATE
```

## Heroku Deployment

### 1. Install Heroku CLI

```bash
curl https://cli-assets.heroku.com/install.sh | sh
heroku login
```

### 2. Create Apps

```bash
heroku create baddestpage-backend
heroku create baddestpage-frontend
```

### 3. Add Buildpacks

```bash
heroku buildpacks:add heroku/nodejs --app baddestpage-backend
heroku buildpacks:add heroku/nodejs --app baddestpage-frontend
```

### 4. Set Environment Variables

```bash
heroku config:set NODE_ENV=production --app baddestpage-backend
heroku config:set JWT_SECRET=<secret> --app baddestpage-backend
heroku config:set DATABASE_URL=<postgres-url> --app baddestpage-backend
```

### 5. Deploy

```bash
git push heroku main
```

## Environment Setup

Production `.env`:
```
NODE_ENV=production
PORT=8080

DB_HOST=<rds-endpoint>
DB_PORT=5432
DB_NAME=baddestpage
DB_USER=admin
DB_PASSWORD=<secure-password>

REDIS_URL=<elasticache-endpoint>

JWT_SECRET=<secure-random-key>
JWT_EXPIRES_IN=7d

STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...

NEXT_PUBLIC_API_URL=https://api.baddestpage.com
```

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build and push
        run: |
          docker build -t baddestpage-backend:${{ github.sha }} ./backend
          docker push <registry>/baddestpage-backend:${{ github.sha }}
```

## Monitoring

### CloudWatch

```bash
# View logs
aws logs tail /ecs/baddestpage-backend --follow

# Create alarms
aws cloudwatch put-metric-alarm \
  --alarm-name baddestpage-cpu \
  --alarm-description "Alert on high CPU" \
  --metric-name CPUUtilization \
  --namespace AWS/ECS \
  --statistic Average \
  --period 300 \
  --threshold 80
```

### Application Monitoring

Add monitoring libraries:
```bash
npm install datadog-browser-rum
npm install @sentry/nextjs
```

## Backup Strategy

### Database Backups

```bash
# Create manual snapshot
aws rds create-db-snapshot \
  --db-instance-identifier baddestpage-db \
  --db-snapshot-identifier baddestpage-backup-$(date +%s)

# Enable automated backups (7 days)
aws rds modify-db-instance \
  --db-instance-identifier baddestpage-db \
  --backup-retention-period 7 \
  --apply-immediately
```

## SSL/TLS

```bash
# Request SSL certificate
aws acm request-certificate \
  --domain-name baddestpage.com \
  --validation-method DNS

# Attach to ALB/CloudFront
aws elbv2 modify-listener \
  --listener-arn <arn> \
  --certificates CertificateArn=<cert-arn>
```
