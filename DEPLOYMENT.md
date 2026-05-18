# KrishiMitra Deployment Guide

## Prerequisites

### System Requirements
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)
- PostgreSQL 14+
- Redis 7+

### API Keys Required
1. **OpenWeather API Key** - For weather data
2. **OpenAI API Key** - For AI chat functionality
3. **Google Gemini API Key** - Alternative AI model
4. **Agmarknet API Key** - For market prices (optional)

## Quick Start with Docker

### 1. Clone and Setup
```bash
git clone <repository-url>
cd krishi-mitra
```

### 2. Configure Environment Variables
```bash
# Copy example environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# Edit the files with your API keys
# backend/.env
# frontend/.env.local
```

### 3. Start with Docker Compose
```bash
docker-compose up -d
```

### 4. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Manual Deployment

### Backend Setup

#### 1. Install Python Dependencies
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

#### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your configuration
```

#### 3. Initialize Database
```bash
# Create database (PostgreSQL)
createdb krishimitra

# Run migrations (if using Alembic)
alembic upgrade head

# Or create tables directly
python -c "from app.core.database import init_db; init_db()"
```

#### 4. Start Backend Server
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup

#### 1. Install Node.js Dependencies
```bash
cd frontend
npm install
```

#### 2. Configure Environment
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

#### 3. Start Development Server
```bash
npm run dev
```

#### 4. Build for Production
```bash
npm run build
npm start
```

## Production Deployment

### Option 1: Docker Production
```bash
# Build and run production containers
docker-compose -f docker-compose.prod.yml up -d
```

### Option 2: Manual Production Setup

#### Backend (Using Gunicorn)
```bash
cd backend
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### Frontend (Using PM2)
```bash
cd frontend
npm run build
pm2 start npm --name "krishimitra-frontend" -- start
```

### Option 3: Cloud Platforms

#### AWS Elastic Beanstalk
```bash
# Deploy backend
eb init -p python-3.11 krishimitra-backend
eb create krishimitra-prod

# Deploy frontend to S3 + CloudFront
npm run build
aws s3 sync out/ s3://your-bucket-name
```

#### Vercel (Frontend)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Railway/Render (Backend)
- Connect GitHub repository
- Set environment variables
- Deploy automatically

## Environment Variables

### Backend (.env)
```env
# Required
DATABASE_URL=postgresql://user:password@host:5432/krishimitra
JWT_SECRET_KEY=your-secret-key-change-in-production
OPENWEATHER_API_KEY=your-openweather-api-key

# Optional but recommended
OPENAI_API_KEY=your-openai-api-key
GEMINI_API_KEY=your-gemini-api-key
AGMARKNET_API_KEY=your-agmarknet-api-key
REDIS_URL=redis://localhost:6379/0

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WEATHER_API_KEY=your-openweather-api-key
```

## Database Management

### Backup Database
```bash
pg_dump -U postgres krishimitra > backup_$(date +%Y%m%d).sql
```

### Restore Database
```bash
psql -U postgres krishimitra < backup_file.sql
```

### Run Migrations
```bash
cd backend
alembic upgrade head
```

## Monitoring and Maintenance

### Logs
```bash
# Docker logs
docker-compose logs -f

# Backend logs
tail -f backend.log

# Frontend logs
pm2 logs krishimitra-frontend
```

### Health Checks
```bash
# API health
curl http://localhost:8000/health

# Database health
pg_isready -h localhost -p 5432

# Redis health
redis-cli ping
```

### Performance Monitoring
- Use Prometheus + Grafana for metrics
- Set up Sentry for error tracking
- Configure LogRocket for frontend analytics

## Security Considerations

### 1. SSL/TLS
- Use Let's Encrypt for free SSL certificates
- Configure HTTPS redirects
- Enable HSTS headers

### 2. API Security
- Rate limiting
- CORS configuration
- Input validation
- SQL injection prevention

### 3. Data Protection
- Encrypt sensitive data
- Regular backups
- Access controls

### 4. Server Security
- Firewall configuration
- Regular updates
- SSH key authentication

## Scaling

### Horizontal Scaling
```yaml
# docker-compose.scale.yml
services:
  backend:
    deploy:
      replicas: 3
    environment:
      - DATABASE_URL=postgresql://...
      - REDIS_URL=redis://...
```

### Database Scaling
- Read replicas for PostgreSQL
- Connection pooling with PgBouncer
- Redis cluster for caching

### File Storage
- Use S3/MinIO for uploaded images
- CDN for static assets
- Image optimization

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check PostgreSQL is running
   - Verify connection string
   - Check firewall rules

2. **Redis Connection Issues**
   - Ensure Redis is running
   - Check Redis configuration
   - Verify network connectivity

3. **API Keys Not Working**
   - Verify API keys are correct
   - Check rate limits
   - Confirm service availability

4. **Frontend Not Connecting to Backend**
   - Check CORS configuration
   - Verify API URL
   - Check network requests in browser

### Debug Mode
```bash
# Backend debug
DEBUG=True uvicorn main:app --reload

# Frontend debug
NEXT_DEBUG=true npm run dev
```

## Support

For issues and questions:
1. Check the README.md
2. Review API documentation at /docs
3. Open GitHub issues
4. Contact support team

## Updates and Maintenance

### Update Dependencies
```bash
# Backend
cd backend
pip install --upgrade -r requirements.txt

# Frontend
cd frontend
npm update
```

### Database Migrations
```bash
cd backend
alembic revision --autogenerate -m "Description"
alembic upgrade head
```

### Backup Strategy
- Daily automated backups
- Off-site storage
- Test restore procedures regularly