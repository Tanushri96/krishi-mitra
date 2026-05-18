# 🌾 KrishiMitra - Farmer Advisory Copilot

<div align="center">

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

**AI-powered intelligent assistant for farmers providing personalized agricultural advice**

</div>

## 🚀 Quick Start

### Windows (One-click Setup)
```bash
# Run the setup script
setup_project.bat

# Or run the project
run_project.bat
```

### Manual Setup
```bash
# 1. Clone and navigate
git clone <repository-url>
cd krishi-mitra

# 2. Set up environment
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# 3. Start with Docker
docker-compose up -d

# 4. Initialize database
cd backend
python migrations/init_db.py
```

## 📱 Application URLs

| Service | URL | Description |
|---------|-----|-------------|
| 🌐 Frontend | http://localhost:3000 | Main application interface |
| ⚙️ Backend API | http://localhost:8000 | REST API endpoints |
| 📚 API Docs | http://localhost:8000/docs | Interactive API documentation |
| 🔧 Health Check | http://localhost:8000/health | Service health status |

## 👤 Default Credentials

| Email | Password | Role |
|-------|----------|------|
| `farmer1@example.com` | `password123` | Sample Farmer 1 |
| `farmer2@example.com` | `password123` | Sample Farmer 2 |
| `farmer3@example.com` | `password123` | Sample Farmer 3 |

## 🎯 Core Features

### 🤖 **AI Chat Copilot**
- Conversational AI assistant for agricultural queries
- Multilingual support (English, Hindi, Kannada, Tamil, Telugu)
- Context-aware responses based on user profile
- Step-by-step agricultural guidance
- Scientific explanations in simple language

### 🌤️ **Weather Intelligence**
- Live weather forecasts with 7-day predictions
- Weather alerts and crop-specific advisories
- Rainfall predictions and irrigation recommendations
- Temperature and humidity monitoring
- UV index and wind speed information

### 📊 **Market Price Dashboard**
- Real-time market prices for crops
- Price trends and historical data
- Market alerts and trading recommendations
- Nearby market information
- Price comparison across markets

### 🩺 **Crop Doctor (Disease Detection)**
- Image upload for disease detection
- AI-powered disease identification
- Treatment recommendations (organic + chemical)
- Prevention methods and care tips
- Severity assessment and action plans

### 📅 **Farming Calendar**
- Personalized activity scheduling
- Reminders for sowing, watering, fertilizing, etc.
- Weather impact analysis
- Activity tracking and completion
- Priority-based task management

## 🏗️ **Project Structure**

```
krishi-mitra/
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── api/               # API routes (auth, chat, weather, etc.)
│   │   ├── core/              # Core configurations
│   │   ├── models/            # Database models
│   │   ├── schemas/           # Pydantic schemas
│   │   ├── services/          # Business logic
│   │   └── utils/             # Utility functions
│   ├── migrations/            # Database initialization scripts
│   ├── requirements.txt       # Python dependencies
│   ├── main.py               # FastAPI application
│   └── Dockerfile            # Docker configuration
│
├── frontend/                  # Next.js Frontend
│   ├── app/                  # App router pages
│   ├── components/           # React components
│   ├── lib/                  # Utility libraries (API client, utils)
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript types
│   ├── package.json         # Node.js dependencies
│   └── Dockerfile           # Docker configuration
│
├── docker-compose.yml        # Docker Compose setup
├── setup_project.bat         # Windows setup script
├── run_project.bat          # Windows run script
├── test_application.py      # Application test suite
├── README.md                # This file
├── DEPLOYMENT.md            # Deployment guide
├── SETUP_GUIDE.md           # Detailed setup instructions
└── PROJECT_SUMMARY.md       # Complete project overview
```

## 🛠️ **Tech Stack**

### **Backend**
- **FastAPI** - Modern Python web framework with automatic docs
- **PostgreSQL** - Relational database for structured data
- **SQLAlchemy** - ORM for database operations
- **JWT** - Secure authentication tokens
- **OpenAI/Gemini API** - AI chat capabilities
- **OpenWeather API** - Weather data integration
- **Redis** - Caching and session management

### **Frontend**
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management with validation
- **Lucide React** - Beautiful icon library

### **DevOps & Infrastructure**
- **Docker** - Containerization for consistent environments
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Reverse proxy and load balancing (optional)
- **Git** - Version control

## ⚙️ **Configuration**

### **Required API Keys**
Edit `backend/.env` and add your API keys:

```env
# Weather API
OPENWEATHER_API_KEY=your-openweather-api-key

# AI APIs (at least one required)
OPENAI_API_KEY=your-openai-api-key
GEMINI_API_KEY=your-gemini-api-key

# Market API (optional)
AGMARKNET_API_KEY=your-agmarknet-api-key

# Database
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/krishimitra

# JWT Authentication
JWT_SECRET_KEY=your-super-secret-jwt-key-change-this-in-production
```

### **Frontend Configuration**
Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WEBSOCKET_URL=ws://localhost:8000/ws
```

## 🧪 **Testing**

### **Run Test Suite**
```bash
# Test the entire application
python test_application.py

# Test specific components
cd backend && pytest
cd frontend && npm test
```

### **Test Coverage**
- ✅ API endpoints and responses
- ✅ Database operations
- ✅ Authentication flow
- ✅ Frontend components
- ✅ Integration between services

## 🐳 **Docker Commands**

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose up -d --build

# Check service status
docker-compose ps
```

## 📊 **Database Schema**

### **Core Tables**
1. **users** - Farmer profiles with location and farm details
2. **chat_sessions** - AI chat conversations
3. **chat_messages** - Individual chat messages
4. **crops** - Crop information and requirements
5. **diseases** - Disease data and treatments
6. **weather_records** - Weather data history
7. **market_prices** - Market price information
8. **farming_activities** - Calendar activities and reminders

### **Initialize Database**
```bash
cd backend
python migrations/init_db.py
```

## 🚀 **Development**

### **Backend Development**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### **Frontend Development**
```bash
cd frontend
npm install
npm run dev
```

### **Code Quality**
```bash
# Backend linting
cd backend
black .  # Code formatting
isort .  # Import sorting
flake8 . # Code quality

# Frontend linting
cd frontend
npm run lint  # ESLint
npm run format # Prettier formatting
```

## 📈 **API Documentation**

The API is fully documented with OpenAPI/Swagger. Access the interactive documentation at:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### **Key API Endpoints**
- `POST /api/auth/login` - User authentication
- `POST /api/chat/message` - Send chat message to AI
- `GET /api/weather/current` - Get current weather
- `GET /api/market/prices` - Get market prices
- `POST /api/disease/upload` - Upload crop image for analysis

## 🎨 **UI/UX Features**

### **Design Principles**
- **Modern & Premium** - High-quality startup feel
- **Mobile-First** - Responsive across all devices
- **Agricultural Theme** - Green color palette with earthy tones
- **Smooth Animations** - Framer Motion transitions
- **Interactive Elements** - Hover effects and micro-interactions
- **Clean Layout** - Card-based design with ample white space

### **Visual Elements**
- Gradient backgrounds and glassmorphism effects
- Animated charts and data visualizations
- Interactive weather cards and market tables
- Image upload interface with preview
- Calendar view with drag-and-drop capabilities
- Notification system with real-time updates

## 🔧 **Troubleshooting**

### **Common Issues**

1. **Database connection failed**
   ```bash
   # Check if PostgreSQL is running
   docker-compose ps
   
   # Restart database
   docker-compose restart postgres
   ```

2. **API not responding**
   ```bash
   # Check backend logs
   docker-compose logs backend
   
   # Restart backend
   docker-compose restart backend
   ```

3. **Frontend not loading**
   ```bash
   # Check frontend logs
   docker-compose logs frontend
   
   # Rebuild frontend
   cd frontend && npm run build
   ```

### **Logs Location**
- Backend logs: `docker-compose logs backend`
- Frontend logs: `docker-compose logs frontend`
- Database logs: `docker-compose logs postgres`

## 📚 **Documentation**

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment guide
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete project overview

## 🤝 **Contributing**

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### **Development Guidelines**
- Write clear commit messages
- Add tests for new features
- Update documentation as needed
- Follow the existing code style

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- Farmers and agricultural experts who provided insights
- Open source community for amazing tools and libraries
- AI/ML research community for advancing agricultural technology
- Weather and market data providers for valuable information

## 📞 **Support**

- **GitHub Issues**: [Report bugs or request features](https://github.com/yourusername/krishi-mitra/issues)
- **Email**: support@krishimitra.com
- **Documentation**: Check the [SETUP_GUIDE.md](SETUP_GUIDE.md) for common issues

---

<div align="center">

**Built with ❤️ for farmers everywhere**

[🌐 Website](https://krishimitra.com) | [📖 Documentation](https://docs.krishimitra.com) | [🐦 Twitter](https://twitter.com/krishimitra)

</div>