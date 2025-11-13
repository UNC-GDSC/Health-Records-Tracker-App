# Deployment Guide

This guide covers various deployment strategies for the Health Records Tracker App.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Docker Deployment](#docker-deployment)
- [Manual Deployment](#manual-deployment)
- [Cloud Deployment](#cloud-deployment)
- [Production Checklist](#production-checklist)
- [Monitoring and Maintenance](#monitoring-and-maintenance)

## Prerequisites

- **Node.js** v18 or v20
- **MongoDB** v7+ (local, Docker, or hosted)
- **Docker** and Docker Compose (for containerized deployment)
- **Domain name** (for production)
- **SSL certificate** (for HTTPS)

## Environment Variables

### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Database
MONGO_URI=mongodb://mongodb:27017/health_records_db

# Application
APP_NAME=HealthRecordsTracker

# Security
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
```

### Frontend Environment Variables

Create a `.env.production` file in the `frontend` directory:

```env
REACT_APP_BACKEND_URL=https://api.yourdomain.com
REACT_APP_NAME=HealthRecordsTracker
NODE_ENV=production
```

## Docker Deployment

### Using Docker Compose (Recommended)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/UNC-GDSC/Health-Records-Tracker-App.git
   cd Health-Records-Tracker-App
   ```

2. **Configure environment variables:**
   Update `docker-compose.yml` with your production values or use environment files.

3. **Build and start services:**
   ```bash
   docker-compose up -d --build
   ```

4. **Verify deployment:**
   ```bash
   docker-compose ps
   docker-compose logs -f
   ```

5. **Access the application:**
   - Frontend: http://your-server:3000
   - Backend API: http://your-server:5000
   - API Docs: http://your-server:5000/api-docs

### Individual Docker Containers

#### Backend
```bash
cd backend
docker build -t health-records-backend .
docker run -d \
  --name health-records-backend \
  -p 5000:5000 \
  -e MONGO_URI=your_mongo_uri \
  -e NODE_ENV=production \
  health-records-backend
```

#### Frontend
```bash
cd frontend
docker build -t health-records-frontend .
docker run -d \
  --name health-records-frontend \
  -p 3000:80 \
  health-records-frontend
```

## Manual Deployment

### Backend Deployment

1. **Install dependencies:**
   ```bash
   cd backend
   npm ci --production
   ```

2. **Set up environment:**
   ```bash
   cp .env.example .env
   # Edit .env with production values
   ```

3. **Start the server:**
   ```bash
   NODE_ENV=production npm start
   ```

4. **Use a process manager (PM2 recommended):**
   ```bash
   npm install -g pm2
   pm2 start server.js --name health-records-api
   pm2 save
   pm2 startup
   ```

### Frontend Deployment

1. **Install dependencies:**
   ```bash
   cd frontend
   npm ci
   ```

2. **Build for production:**
   ```bash
   npm run build
   ```

3. **Serve with Nginx:**
   Create `/etc/nginx/sites-available/health-records`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/health-records/build;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       location /api {
           proxy_pass http://localhost:5000/api;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable the site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/health-records /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

## Cloud Deployment

### AWS Deployment

#### Using Elastic Beanstalk

1. **Install EB CLI:**
   ```bash
   pip install awsebcli
   ```

2. **Initialize EB:**
   ```bash
   eb init -p docker health-records-app
   ```

3. **Create environment:**
   ```bash
   eb create production
   ```

4. **Deploy:**
   ```bash
   eb deploy
   ```

#### Using ECS (Elastic Container Service)

1. Push Docker images to ECR
2. Create task definitions
3. Create ECS service
4. Configure load balancer
5. Set up auto-scaling

### Heroku Deployment

#### Backend
```bash
cd backend
heroku create health-records-api
heroku addons:create mongolab
git push heroku main
```

#### Frontend
```bash
cd frontend
heroku create health-records-app
heroku buildpacks:set mars/create-react-app
git push heroku main
```

### DigitalOcean App Platform

1. Connect your GitHub repository
2. Configure build settings:
   - Backend: Node.js with Dockerfile
   - Frontend: Static Site with Dockerfile
3. Add MongoDB database
4. Configure environment variables
5. Deploy

### Vercel (Frontend Only)

```bash
cd frontend
npm install -g vercel
vercel
```

## Production Checklist

### Security

- [ ] HTTPS enabled with valid SSL certificate
- [ ] Environment variables properly configured
- [ ] Database secured with authentication
- [ ] CORS configured with specific origins
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] Secrets not committed to repository
- [ ] Database backups scheduled
- [ ] Input validation enabled
- [ ] Logging configured

### Performance

- [ ] Response compression enabled
- [ ] Static assets cached
- [ ] Database indexed appropriately
- [ ] Image optimization applied
- [ ] CDN configured for static assets
- [ ] Load balancing configured
- [ ] Health checks implemented
- [ ] Monitoring set up

### Monitoring

- [ ] Application logs centralized
- [ ] Error tracking configured (e.g., Sentry)
- [ ] Uptime monitoring active
- [ ] Performance monitoring enabled
- [ ] Database monitoring configured
- [ ] Alerts set up for critical issues
- [ ] Backup verification automated

## Monitoring and Maintenance

### Health Checks

Monitor these endpoints:
- `GET /api/health` - Application health
- `GET /api/metrics` - System metrics

### Logs

Access logs:
```bash
# Docker
docker-compose logs -f backend
docker-compose logs -f frontend

# PM2
pm2 logs health-records-api
```

### Backups

#### MongoDB Backup
```bash
# Create backup
mongodump --uri="mongodb://localhost:27017/health_records_db" --out=/backups/$(date +%Y%m%d)

# Restore backup
mongorestore --uri="mongodb://localhost:27017/health_records_db" /backups/20240113
```

#### Automated Backups
Set up cron job:
```bash
0 2 * * * /path/to/backup-script.sh
```

### Updates

1. **Backup database**
2. **Pull latest changes**
3. **Update dependencies**
4. **Run tests**
5. **Deploy with zero downtime**
6. **Verify deployment**
7. **Monitor for issues**

### Rollback Procedure

```bash
# Docker
docker-compose down
docker-compose up -d --build [previous-version]

# PM2
pm2 stop health-records-api
git checkout [previous-commit]
npm install
pm2 restart health-records-api
```

## Troubleshooting

### Common Issues

#### Database Connection Failed
- Verify MongoDB is running
- Check connection string
- Verify network connectivity
- Check firewall rules

#### Application Won't Start
- Check logs for errors
- Verify environment variables
- Ensure ports are available
- Check dependencies installed

#### High Memory Usage
- Check for memory leaks
- Review database queries
- Optimize large payloads
- Consider scaling

### Performance Optimization

1. **Enable caching**
2. **Optimize database queries**
3. **Use connection pooling**
4. **Implement pagination**
5. **Compress responses**
6. **Use CDN for static assets**
7. **Optimize images**
8. **Minimize bundle size**

## Support

For deployment issues:
- Check [GitHub Issues](https://github.com/UNC-GDSC/Health-Records-Tracker-App/issues)
- Review logs
- Consult documentation
- Contact maintainers

---

**Important:** Never commit sensitive information (API keys, passwords, certificates) to version control. Always use environment variables and secrets management.
