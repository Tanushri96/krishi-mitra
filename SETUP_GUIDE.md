# KrishiMitra - Setup and Running Guide

## Project Structure Created

```
krishi-mitra/
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── api/               # API routes
│   │   ├── core/              # Core configurations
│   │   ├── models/            # Database models
│   │   ├── schemas/           # Pydantic schemas
│   │   ├── services/          # Business logic
│   │   └── utils/             # Utility functions
│   ├── tests/
│   ├── migrations/
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Environment variables template
│   ├── main.py               # FastAPI application
│   └── Dockerfile            # Docker configuration
│
├── frontend/                  # Next.js Frontend
│   ├── app/                  # App router pages
│   ├── components/           # React components
│   │   ├── ui/              # UI components (Button, Card, etc.)
│   │   └── ...              # Feature components
│   ├── lib/                  # Utility libraries
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript types
│   ├── utils/               # Utility functions
│   ├── public/              # Static assets
│   ├── package.json         # Node.js dependencies
│   ├── tailwind.config.js   # Tailwind configuration
│   ├── next.config.js       # Next.js configuration
│   └── Dockerfile           # Docker configuration
│
├── ml-models/               # Machine learning models
├── docker/                  # Docker configurations
├── docs/                    # Documentation
├── docker-compose.yml       # Docker Compose setup
├── .gitignore              # Git ignore rules
├── README.md               # Project overview
├── DEPLOYMENT.md           # Deployment guide
└── SETUP_GUIDE.md          # This file
```

## Quick Start

### Option 1: Docker (Recommended)

1. **Clone and navigate to project**
   ```bash
   cd krishi-mitra
   ```

2. **Set up environment variables**
   ```bash
   # Copy example files
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env.local
   
   # Edit with your API keys
   # You need:
   # - OPENWEATHER_API_KEY (from openweathermap.org)
   # - OPENAI_API_KEY (optional, from platform.openai.com)
   # - GEMINI_API_KEY (optional, from ai.google.dev)
   ```

3. **Start with Docker Compose**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Option 2: Manual Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment and install dependencies**
   ```bash
   python -m venv venv
   
   # On Windows:
   venv\Scripts\activate
   
   # On Mac/Linux:
   source venv/bin/activate
   
   pip install -r requirements.txt
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

4. **Initialize database**
   ```bash
   # Create database (PostgreSQL required)
   # Update DATABASE_URL in .env
   
   # Initialize tables
   python -c "from app.core.database import init_db; init_db()"
   ```

5. **Start backend server**
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local
   # Set NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Access frontend**
   - Open http://localhost:3000

## Features Implemented

### Backend (FastAPI)
- ✅ User authentication (JWT tokens)
- ✅ Database models (Users, Crops, Weather, Market, etc.)
- ✅ API structure with routers
- ✅ Environment configuration
- ✅ Database connection setup
- ✅ Authentication service
- ✅ CORS configuration
- ✅ Health check endpoint

### Frontend (Next.js 14)
- ✅ Modern UI with Tailwind CSS
- ✅ Framer Motion animations
- ✅ Responsive design
- ✅ Component library (shadcn/ui inspired)
- ✅ Navigation system
- ✅ Hero section with animations
- ✅ Features showcase
- ✅ Theme system
- ✅ Toast notifications

### Infrastructure
- ✅ Docker configuration
- ✅ Docker Compose setup
- ✅ PostgreSQL + Redis services
- ✅ Nginx proxy (optional)
- ✅ Deployment guides
- ✅ Environment management

## Next Steps to Complete

### 1. Database Setup
- Install PostgreSQL and create database
- Run migrations to create tables
- Seed initial data (crops, diseases, etc.)

### 2. API Keys Setup
- Get OpenWeather API key (free tier available)
- Get OpenAI/Gemini API keys for AI features
- Configure in .env files

### 3. Additional Features to Implement

#### Backend
- [ ] AI chat service integration
- [ ] Weather API integration
- [ ] Market price API integration
- [ ] Disease detection model
- [ ] File upload for images
- [ ] Email service
- [ ] SMS notifications
- [ ] Voice assistant API
- [ ] Crop recommendation engine
- [ ] Farming calendar logic

#### Frontend
- [ ] Authentication pages (login/register)
- [ ] Dashboard layout
- [ ] AI chat interface
- [ ] Weather dashboard
- [ ] Market price charts
- [ ] Disease detection upload
- [ ] Farming calendar
- [ ] User profile
- [ ] Settings page
- [ ] Voice assistant UI

### 4. Testing
- [ ] Unit tests for backend
- [ ] Integration tests
- [ ] Frontend component tests
- [ ] E2E testing

### 5. Deployment
- [ ] Production Docker configuration
- [ ] CI/CD pipeline
- [ ] Monitoring setup
- [ ] Backup strategy

## Development Commands

### Backend
```bash
# Run development server
uvicorn main:app --reload

# Run tests
pytest

# Create migration
alembic revision --autogenerate -m "description"

# Apply migration
alembic upgrade head
```

### Frontend
```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type checking
npm run type-check
```

## API Endpoints Available

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update user

### Other Endpoints (To be implemented)
- `/api/chat` - AI chat endpoints
- `/api/weather` - Weather data
- `/api/crops` - Crop information
- `/api/market` - Market prices
- `/api/disease` - Disease detection
- `/api/activities` - Farming activities

## Troubleshooting

### Common Issues

1. **Database connection failed**
   - Check PostgreSQL is running
   - Verify DATABASE_URL in .env
   - Check firewall settings

2. **Frontend can't connect to backend**
   - Check CORS origins in backend config
   - Verify NEXT_PUBLIC_API_URL in frontend
   - Check if backend is running on port 8000

3. **Missing API keys**
   - Get free API keys from providers
   - Add them to .env files
   - Restart servers

4. **Docker issues**
   - Check Docker is running
   - Run `docker-compose logs` to see errors
   - Check port conflicts

### Getting Help
- Check API documentation at http://localhost:8000/docs
- Review error logs in console
- Check browser developer tools for frontend issues

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Add tests
5. Submit pull request

## License

MIT License - See LICENSE file

---

**KrishiMitra** is now ready for development! The foundation is complete with modern architecture, beautiful UI, and scalable backend. Start by setting up your database and API keys, then implement the specific features for your agricultural advisory system.